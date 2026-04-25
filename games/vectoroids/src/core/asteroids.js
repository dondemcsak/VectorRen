// ---------------------------------------------------------------------------
// Asteroid Entity
// Handles creation, movement, wrapping, and splitting.
// ---------------------------------------------------------------------------

import { applyWrapping } from "../utils/wrapping.js";

// Constants
const ASTEROID_SPEED_MIN = 10;
const ASTEROID_SPEED_MAX = 30;

const ASTEROID_SIZES = {
  large:  { radius: 9,  next: "medium" },
  medium: { radius: 6,  next: "small"  },
  small:  { radius: 3,  next: null     }
};

let nextId = 0;

// ---------------------------------------------------------------------------
// 1. CREATE ASTEROID
// Random position, random velocity, random rotation.
// speedMultiplier scales the velocity (default 1.0).
// ---------------------------------------------------------------------------

export function createAsteroid(
  position = randomSpawnPosition(),
  velocity = randomVelocity(),
  size = "large",
  speedMultiplier = 1.0
) {
  return {
    id: nextId++,
    position: { ...position },
    velocity: { x: velocity.x * speedMultiplier, y: velocity.y * speedMultiplier },
    rotation: Math.random() * 360,
    radius: ASTEROID_SIZES[size].radius,
    size,
    speedMultiplier
  };
}

// ---------------------------------------------------------------------------
// 2. SPAWN WAVE
// Creates `count` large asteroids from random edge positions.
// speedMultiplier compounds across waves (wave 1 = 1.0, wave 2 = 1.1, etc.)
// ---------------------------------------------------------------------------

export function spawnWave(count, speedMultiplier = 1.0) {
  const list = [];
  for (let i = 0; i < count; i++) {
    list.push(createAsteroid(randomSpawnPosition(), randomVelocity(), "large", speedMultiplier));
  }
  return list;
}

// ---------------------------------------------------------------------------
// 2. UPDATE ASTEROIDS
// ---------------------------------------------------------------------------

export function updateAsteroids(asteroids, dt) {
  for (const asteroid of asteroids) {
    asteroid.position.x += asteroid.velocity.x * dt;
    asteroid.position.y += asteroid.velocity.y * dt;

    // Optional slow rotation
    asteroid.rotation += 10 * dt;

    applyWrapping(asteroid);
  }
}

// ---------------------------------------------------------------------------
// 3. SPLITTING
// Returns an array of new asteroids (0, 2 depending on size).
// ---------------------------------------------------------------------------

export function splitAsteroid(asteroid) {
  const next = ASTEROID_SIZES[asteroid.size].next;

  // Small asteroids do not split
  if (!next) return [];

  const children = [];

  for (let i = 0; i < 2; i++) {
    children.push(
      createAsteroid(
        asteroid.position,
        randomVelocity(),
        next,
        asteroid.speedMultiplier ?? 1.0
      )
    );
  }

  return children;
}

// ---------------------------------------------------------------------------
// 4. RANDOM HELPERS
// ---------------------------------------------------------------------------

function randomSpawnPosition() {
  // Spawn near edges for classic Asteroids feel
  const edge = Math.floor(Math.random() * 4);

  switch (edge) {
    case 0: return { x: -100, y: randRange(-100, 100) };
    case 1: return { x: 100,  y: randRange(-100, 100) };
    case 2: return { x: randRange(-100, 100), y: -100 };
    case 3: return { x: randRange(-100, 100), y: 100 };
  }
}

function randomVelocity() {
  const angle = Math.random() * Math.PI * 2;
  const speed = randRange(ASTEROID_SPEED_MIN, ASTEROID_SPEED_MAX);

  return {
    x: Math.cos(angle) * speed,
    y: Math.sin(angle) * speed
  };
}

function randRange(min, max) {
  return min + Math.random() * (max - min);
}
