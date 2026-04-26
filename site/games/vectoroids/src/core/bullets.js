// ---------------------------------------------------------------------------
// Bullet Entity
// Handles creation, movement, lifetime, and wrapping.
// ---------------------------------------------------------------------------

import { applyWrapping } from "../utils/wrapping.js";

// Constants
const BULLET_SPEED = 120;     // units per second
const BULLET_LIFETIME = 1.2;  // seconds
const BULLET_RADIUS = 1;
const BULLET_GRACE = 0.1;     // seconds before the bullet can harm the ship

let nextId = 0;

// ---------------------------------------------------------------------------
// 1. CREATE BULLET
// position:     ship.position
// rotationDeg:  ship.rotation (degrees)
// shipVelocity: ship.velocity — added to bullet so momentum is preserved
// ---------------------------------------------------------------------------

export function createBullet(position, rotationDeg, shipVelocity = { x: 0, y: 0 }) {
  const angle = (rotationDeg * Math.PI) / 180;

  return {
    id: nextId++,
    position: { x: position.x, y: position.y },
    velocity: {
      x: Math.cos(angle) * BULLET_SPEED + shipVelocity.x,
      y: Math.sin(angle) * BULLET_SPEED + shipVelocity.y
    },
    lifetime:  BULLET_LIFETIME,
    graceTime: BULLET_GRACE,
    radius:    BULLET_RADIUS
  };
}

// ---------------------------------------------------------------------------
// 2. UPDATE BULLETS
// Moves bullets, reduces lifetime, marks expired ones.
// ---------------------------------------------------------------------------

export function updateBullets(bullets, dt) {
  for (const bullet of bullets) {
    // Movement
    bullet.position.x += bullet.velocity.x * dt;
    bullet.position.y += bullet.velocity.y * dt;

    // Grace period — bullet cannot hurt the ship until it has cleared
    if (bullet.graceTime > 0) bullet.graceTime -= dt;

    // Lifetime countdown
    bullet.lifetime -= dt;
    if (bullet.lifetime <= 0) {
      bullet._remove = true;
    }

    // Wrapping
    applyWrapping(bullet);
  }
}
