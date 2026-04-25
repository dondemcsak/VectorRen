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
  renderAsteroids(state.asteroids);

  if (state.phase === "playing") {
    renderShip(state.ship);
    renderBullets(state.bullets);
  }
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
// 3. SHIP RENDERING
// ---------------------------------------------------------------------------

function renderShip(ship) {
  const group = ensureEntityGroup("ship", "ship-entity");

  ensureSymbolUse(group, "#ship-shape");
  updateEntityTransform(group, ship.position, ship.rotation);

  // Optional thrust flame
  const flame = group.querySelector(".thrust");
  if (flame) {
    flame.style.display = ship.thrusting ? "block" : "none";
  }
}

// ---------------------------------------------------------------------------
// 4. ASTEROID RENDERING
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
