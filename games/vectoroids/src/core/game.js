// ---------------------------------------------------------------------------
// Vectoroids Game Core
// State creation, update loop, entity updates, and world reset.
// ---------------------------------------------------------------------------

import { createShip, updateShip, canFire, resetCooldown } from "../core/ship.js";
import { createAsteroid, updateAsteroids, splitAsteroid } from "../core/asteroids.js";
import { createBullet, updateBullets } from "../core/bullets.js";
import { checkCollision } from "../utils/collision.js";
import { applyWrapping } from "../utils/wrapping.js";
import { render, initRenderer } from "../svg/render.js";
import { readInput } from "../input/keyboard.js";
import { createDebris, updateDebris, isDebrisExpired } from "../effects/debris.js";

// ---------------------------------------------------------------------------
// 1. INITIAL STATE
// ---------------------------------------------------------------------------

export function createInitialState() {
  return {
    phase: "start",   // "start" | "playing" | "dying" | "gameover"
    ship: createShip(),
    asteroids: spawnInitialAsteroids(),
    bullets: [],
    debris: [],
    score: 0,
    lives: 5,
    gameOver: false,
    lastTimestamp: 0,
    input: {
      left: false,
      right: false,
      thrust: false,
      fire: false
    }
  };
}

function spawnInitialAsteroids() {
  const list = [];
  for (let i = 0; i < 4; i++) {
    list.push(createAsteroid());
  }
  return list;
}

// ---------------------------------------------------------------------------
// 2. CREATE — injectable factory for both browser and test harness
// Returns { state, update(dt), render() }
// ---------------------------------------------------------------------------

export function create(svgEl) {
  initRenderer(svgEl);
  const state = createInitialState();
  return {
    state,
    update: (dt) => update(state, dt),
    render: () => render(state)
  };
}

// ---------------------------------------------------------------------------
// 3. GAME LOOP — internal, browser-only
// ---------------------------------------------------------------------------

function loop(game, timestamp) {
  const dt = (timestamp - game.state.lastTimestamp) / 1000;
  game.state.lastTimestamp = timestamp;

  readInput(game.state.input);
  game.update(dt);
  game.render();

  requestAnimationFrame(t => loop(game, t));
}

// ---------------------------------------------------------------------------
// 3. UPDATE PIPELINE
// ---------------------------------------------------------------------------

export function update(state, dt) {
  if (state.phase === "start") {
    // On the start screen: drift asteroids only, wait for Space
    updateAsteroids(state.asteroids, dt);
    if (state.input.fire) {
      state.phase = "playing";
      state.input.fire = false; // consume the keypress — don't fire immediately
    }
    return;
  }

  if (state.phase === "dying") {
    // Ship is destroyed: keep everything moving, await debris+bullet expiry
    updateDebris(state.debris, dt);
    updateBullets(state.bullets, dt);
    updateAsteroids(state.asteroids, dt);

    // Bullets can still destroy asteroids while the ship is dying
    for (const bullet of state.bullets) {
      if (bullet._remove) continue;
      for (const asteroid of state.asteroids) {
        if (asteroid._remove) continue;
        if (checkCollision(bullet, asteroid)) {
          bullet._remove = true;
          asteroid._remove = true;
          state.score += scoreFor(asteroid);
        }
      }
    }
    cleanupEntities(state);

    // Only respawn once debris has faded AND all bullets have expired
    const bulletsCleared = state.bullets.length === 0;
    if (isDebrisExpired(state.debris) && bulletsCleared) {
      state.debris = [];
      if (state.gameOver) {
        state.phase = "gameover";
      } else {
        resetWorld(state);
        state.phase = "playing";
      }
    }
    return;
  }

  if (state.phase === "gameover") {
    // Keep asteroids drifting behind the game over screen
    updateAsteroids(state.asteroids, dt);
    if (state.input.fire) {
      state.input.fire = false;
      resetGame(state);
    }
    return;
  }

  updateShip(state.ship, state.input, dt);
  handleFiring(state);
  updateBullets(state.bullets, dt);
  updateAsteroids(state.asteroids, dt);

  handleCollisions(state);
  cleanupEntities(state);
}

// ---------------------------------------------------------------------------
// 4. FIRING
// ---------------------------------------------------------------------------

function handleFiring(state) {
  if (state.input.fire && canFire(state.ship)) {
    state.bullets.push(createBullet(state.ship.position, state.ship.rotation, state.ship.velocity));
    resetCooldown(state.ship);
  }
}

// ---------------------------------------------------------------------------
// 5. COLLISION HANDLING
// ---------------------------------------------------------------------------

function handleCollisions(state) {
  // Bullet–Asteroid
  for (const bullet of state.bullets) {
    if (bullet._remove) continue;
    for (const asteroid of state.asteroids) {
      if (asteroid._remove) continue;
      if (checkCollision(bullet, asteroid)) {
        bullet._remove = true;
        asteroid._remove = true;
        state.score += scoreFor(asteroid);
      }
    }
  }

  // Ship–Bullet (friendly fire — ship flies into its own bullet)
  for (const bullet of state.bullets) {
    if (bullet.graceTime <= 0 && checkCollision(state.ship, bullet)) {
      bullet._remove = true;
      state.lives -= 1;
      state.debris = createDebris(state.ship);
      state.phase = "dying";
      if (state.lives <= 0) {
        state.gameOver = true;
      }
      return;
    }
  }

  // Ship–Asteroid
  for (const asteroid of state.asteroids) {
    if (checkCollision(state.ship, asteroid)) {
      state.lives -= 1;
      state.debris = createDebris(state.ship);
      state.phase = "dying";
      if (state.lives <= 0) {
        state.gameOver = true;
      }
      return;
    }
  }
}

function scoreFor(asteroid) {
  switch (asteroid.size) {
    case "large": return 20;
    case "medium": return 50;
    case "small": return 100;
  }
}

// ---------------------------------------------------------------------------
// 5. CLEANUP & SPLITTING
// ---------------------------------------------------------------------------

function cleanupEntities(state) {
  const newAsteroids = [];

  for (const asteroid of state.asteroids) {
    if (asteroid._remove) {
      const children = splitAsteroid(asteroid);
      newAsteroids.push(...children);
    } else {
      newAsteroids.push(asteroid);
    }
  }

  state.asteroids = newAsteroids;
  state.bullets = state.bullets.filter(b => !b._remove);
}

// ---------------------------------------------------------------------------
// 6. WORLD RESET
// ---------------------------------------------------------------------------

function resetWorld(state) {
  state.ship = createShip();
  state.bullets = [];
  state.asteroids = spawnInitialAsteroids();
}

function resetGame(state) {
  state.ship = createShip();
  state.bullets = [];
  state.debris = [];
  state.asteroids = spawnInitialAsteroids();
  state.score = 0;
  state.lives = 5;
  state.gameOver = false;
  state.phase = "playing";
}

// ---------------------------------------------------------------------------
// 7. GAME START — browser entry point
// ---------------------------------------------------------------------------

export function startGame() {
  const game = create(document.getElementById("game"));
  requestAnimationFrame(t => {
    game.state.lastTimestamp = t;
    loop(game, t);
  });
}
