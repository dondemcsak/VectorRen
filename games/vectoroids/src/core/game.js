// ---------------------------------------------------------------------------
// Vectoroids Game Core
// State creation, update loop, entity updates, and world reset.
// ---------------------------------------------------------------------------

import { createShip, updateShip, canFire, resetCooldown } from "../core/ship.js";
import { createAsteroid, updateAsteroids, splitAsteroid } from "../core/asteroids.js";
import { createBullet, updateBullets } from "../core/bullets.js";
import { checkCollision } from "../utils/collision.js";
import { applyWrapping } from "../utils/wrapping.js";
import { render } from "../svg/render.js";
import { readInput } from "../input/keyboard.js";

// ---------------------------------------------------------------------------
// 1. INITIAL STATE
// ---------------------------------------------------------------------------

export function createInitialState() {
  return {
    ship: createShip(),
    asteroids: spawnInitialAsteroids(),
    bullets: [],
    score: 0,
    lives: 3,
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
// 2. MAIN UPDATE LOOP
// ---------------------------------------------------------------------------

export function gameLoop(state, timestamp) {
  const dt = (timestamp - state.lastTimestamp) / 1000;
  state.lastTimestamp = timestamp;

  readInput(state.input);
  update(state, dt);
  render(state);

  requestAnimationFrame(t => gameLoop(state, t));
}

// ---------------------------------------------------------------------------
// 3. UPDATE PIPELINE
// ---------------------------------------------------------------------------

export function update(state, dt) {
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
    state.bullets.push(createBullet(state.ship.position, state.ship.rotation));
    resetCooldown(state.ship);
  }
}

// ---------------------------------------------------------------------------
// 5. COLLISION HANDLING
// ---------------------------------------------------------------------------

function handleCollisions(state) {
  // Bullet–Asteroid
  for (const bullet of state.bullets) {
    for (const asteroid of state.asteroids) {
      if (checkCollision(bullet, asteroid)) {
        bullet._remove = true;
        asteroid._remove = true;
        state.score += scoreFor(asteroid);
      }
    }
  }

  // Ship–Asteroid
  for (const asteroid of state.asteroids) {
    if (checkCollision(state.ship, asteroid)) {
      state.lives -= 1;
      if (state.lives <= 0) {
        state.gameOver = true;
        return;
      }
      resetWorld(state);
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

// ---------------------------------------------------------------------------
// 7. GAME START
// ---------------------------------------------------------------------------

export function startGame() {
  const state = createInitialState();
  requestAnimationFrame(t => {
    state.lastTimestamp = t;
    gameLoop(state, t);
  });
}
