// ---------------------------------------------------------------------------
// Vectoroids SVG Renderer
// Applies transforms to existing SVG nodes based on game state.
// Creates nodes for new entities; removes nodes for destroyed ones.
// ---------------------------------------------------------------------------

import { ensureEntityGroup, updateEntityTransform, removeStaleGroups, initHelpers } from "./svg-helpers.js";

// Cached reference to the SVG root (guards render() when not initialized)
let svgRoot = null;

// ---------------------------------------------------------------------------
// 1. INITIALIZE RENDERER
// Accepts the SVG root element directly — works in both browser and tests.
// ---------------------------------------------------------------------------

export function initRenderer(svgEl) {
  svgRoot = svgEl;
  const worldGroup = svgEl.querySelector("#world");

  if (!worldGroup) {
    console.error("World <g id='world'> not found in SVG.");
    return;
  }

  initHelpers(worldGroup);
}

// ---------------------------------------------------------------------------
// 2. MAIN RENDER FUNCTION
// Called every frame by the game loop.
// ---------------------------------------------------------------------------

export function render(state) {
  if (!svgRoot) return;

  renderStartScreen(state.phase);
  renderGameOver(state);
  renderHUD(state);
  renderAsteroids(state.asteroids);
  renderDebris(state.debris || []);
  renderBullets(state.bullets);

  const shipVisible = state.phase === "playing";
  renderShip(state.ship, shipVisible);
}

// ---------------------------------------------------------------------------
// 3. START SCREEN
// ---------------------------------------------------------------------------

function renderStartScreen(phase) {
  const screen = svgRoot.querySelector("#start-screen");
  if (!screen) return;

  if (phase === "start") {
    screen.style.display = "";
    // Re-append to guarantee it is the last child of the SVG root,
    // so it always paints on top of #world in SVG document order.
    svgRoot.appendChild(screen);
  } else {
    screen.style.display = "none";
  }
}

// ---------------------------------------------------------------------------
// 4. GAME OVER SCREEN
// ---------------------------------------------------------------------------

function renderGameOver(state) {
  const screen = svgRoot.querySelector("#gameover-screen");
  if (!screen) return;

  if (state.phase === "gameover") {
    const scoreEl = screen.querySelector("#gameover-score");
    if (scoreEl) {
      scoreEl.textContent = String(state.score).padStart(5, "0");
    }
    screen.style.display = "";
    svgRoot.appendChild(screen); // paint on top
  } else {
    screen.style.display = "none";
  }
}

// ---------------------------------------------------------------------------
// 5. HUD — SCORE & LIVES
// ---------------------------------------------------------------------------

const SVG_NS = "http://www.w3.org/2000/svg";

function renderHUD(state) {
  const hud = svgRoot.querySelector("#hud");
  if (!hud) return;

  const visible = state.phase !== "start";
  hud.style.display = visible ? "" : "none";
  if (!visible) return;

  // Score: zero-padded to 5 digits
  const scoreEl = svgRoot.querySelector("#hud-score");
  if (scoreEl) {
    scoreEl.textContent = String(state.score).padStart(5, "0");
  }

  // Lives: spare ship icons below score (current ship is not shown).
  // Icons are ~4 units tall to match the score text, left-aligned, spaced 8 apart.
  const livesGroup = svgRoot.querySelector("#hud-lives");
  if (livesGroup) {
    // During "playing" the current ship is on screen, so spare = lives - 1.
    // During "dying" the current ship is gone but the next hasn't spawned yet,
    // so all remaining lives are spares and we show lives (not lives - 1).
    const count = Math.max(0, state.phase === "playing" ? state.lives - 1 : state.lives);
    const existing = livesGroup.querySelectorAll(".hud-lives-ship");

    // Remove surplus icons
    for (let i = existing.length - 1; i >= count; i--) {
      livesGroup.removeChild(existing[i]);
    }

    // Add missing icons
    for (let i = existing.length; i < count; i++) {
      const g = document.createElementNS(SVG_NS, "g");
      g.classList.add("hud-lives-ship");
      const use = document.createElementNS(SVG_NS, "use");
      use.setAttribute("href", "#ship-shape");
      // Symbol viewBox "-6 -6 12 12" at 6×6 → scale 0.5, ship ±2 world units tall
      use.setAttribute("x", -3);
      use.setAttribute("y", -3);
      use.setAttribute("width", 6);
      use.setAttribute("height", 6);
      g.appendChild(use);
      livesGroup.appendChild(g);
    }

    // Row below score: centered at y=-84, left-aligned at x=-90, 8 units per icon
    const icons = livesGroup.querySelectorAll(".hud-lives-ship");
    icons.forEach((icon, i) => {
      const x = -90 + i * 8;
      icon.setAttribute("transform", `translate(${x}, -84)`);
    });
  }
}

// ---------------------------------------------------------------------------
// 5. SHIP RENDERING
// ---------------------------------------------------------------------------

function renderShip(ship, visible) {
  const group = ensureEntityGroup("ship", "ship-entity");

  if (!visible) {
    group.style.display = "none";
    return;
  }

  group.style.display = "";
  ensureSymbolUse(group, "#ship-shape");
  updateEntityTransform(group, ship.position, ship.rotation);

  // Thrust flame — drawn directly in the group (not inside the <use> symbol)
  // so it's reachable via querySelector and scales with thrustLevel.
  let flame = group.querySelector(".thrust-flame");
  if (!flame) {
    flame = document.createElementNS("http://www.w3.org/2000/svg", "path");
    flame.classList.add("thrust-flame");
    flame.setAttribute("fill", "none");
    flame.setAttribute("stroke", "#ff0");
    flame.setAttribute("stroke-linejoin", "round");
    flame.setAttribute("stroke-linecap", "round");
    group.appendChild(flame);
  }

  // Flame path originates at the rear notch (-2, 0) and extends left.
  // Three sizes grow progressively as thrust is held.
  const flamePaths = {
    0: null,
    1: "M -2,0 L -4,-1.2 L -7,0 L -4,1.2 Z",
    2: "M -2,0 L -5,-2 L -10,0 L -5,2 Z",
    3: "M -2,0 L -5,-2.8 L -14,0 L -5,2.8 Z",
  };

  const level = ship.thrustLevel ?? 0;
  if (level === 0) {
    flame.style.display = "none";
  } else {
    flame.setAttribute("d", flamePaths[level]);
    flame.setAttribute("stroke-width", level === 1 ? "1" : level === 2 ? "1.2" : "1.4");
    flame.style.display = "";
  }
}

// ---------------------------------------------------------------------------
// 4. DEBRIS RENDERING
// ---------------------------------------------------------------------------

function renderDebris(debris) {
  const activeIds = new Set();

  for (const piece of debris) {
    const id = `debris-${piece.id}`;
    activeIds.add(id);
    const group = ensureEntityGroup(id, "debris-entity");

    let line = group.querySelector("line");
    if (!line) {
      line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("stroke", "#0ff");
      line.setAttribute("stroke-width", "1.5");
      line.setAttribute("stroke-linecap", "round");
      group.appendChild(line);
    }

    line.setAttribute("x1", piece.x1);
    line.setAttribute("y1", piece.y1);
    line.setAttribute("x2", piece.x2);
    line.setAttribute("y2", piece.y2);

    // Fade opacity from 1 → 0 over the lifetime
    const opacity = Math.max(0, piece.lifetime / piece.maxLifetime);
    group.setAttribute("opacity", opacity);
  }

  removeStaleGroups("debris-entity", activeIds);
}

// ---------------------------------------------------------------------------
// 5. ASTEROID RENDERING
// ---------------------------------------------------------------------------

function renderAsteroids(asteroids) {
  const activeIds = new Set();

  for (const asteroid of asteroids) {
    const id = `asteroid-${asteroid.id}`;
    activeIds.add(id);
    const group = ensureEntityGroup(id, "asteroid-entity");

    ensureSymbolUse(group, `#asteroid-${asteroid.size}`);
    updateEntityTransform(group, asteroid.position, asteroid.rotation || 0);
  }

  removeStaleGroups("asteroid-entity", activeIds);
}

// ---------------------------------------------------------------------------
// 5. BULLET RENDERING
// ---------------------------------------------------------------------------

function renderBullets(bullets) {
  const activeIds = new Set();

  for (const bullet of bullets) {
    const id = `bullet-${bullet.id}`;
    activeIds.add(id);
    const group = ensureEntityGroup(id, "bullet-entity");

    ensureSymbolUse(group, "#bullet-shape");
    updateEntityTransform(group, bullet.position, 0);
  }

  removeStaleGroups("bullet-entity", activeIds);
}

// ---------------------------------------------------------------------------
// 6. HELPERS
// ---------------------------------------------------------------------------

// Symbol dimensions match each symbol's viewBox.
// x/y offset = -half-width to center the shape at the <g> origin.
const SYMBOL_SIZES = {
  "#ship-shape":       9,
  "#asteroid-large":  24,
  "#asteroid-medium": 16,
  "#asteroid-small":  10,
  "#bullet-shape":     3,
};

// Ensures a <use> element exists inside the group, sized and centered correctly.
function ensureSymbolUse(group, href) {
  let use = group.querySelector("use");
  if (!use) {
    use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    group.appendChild(use);
  }
  use.setAttribute("href", href);

  const size = SYMBOL_SIZES[href];
  if (size) {
    const half = size / 2;
    use.setAttribute("x", -half);
    use.setAttribute("y", -half);
    use.setAttribute("width", size);
    use.setAttribute("height", size);
  }
}
