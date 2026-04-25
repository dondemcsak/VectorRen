// ---------------------------------------------------------------------------
// Bullet Entity
// Handles creation, movement, lifetime, and wrapping.
// ---------------------------------------------------------------------------

import { applyWrapping } from "../utils/wrapping.js";

// Constants
const BULLET_SPEED = 120;     // units per second
const BULLET_LIFETIME = 1.2;  // seconds
const BULLET_RADIUS = 1;

let nextId = 0;

// ---------------------------------------------------------------------------
// 1. CREATE BULLET
// position: ship.position
// rotation: ship.rotation (degrees)
// ---------------------------------------------------------------------------

export function createBullet(position, rotationDeg) {
  const angle = (rotationDeg * Math.PI) / 180;

  return {
    id: nextId++,
    position: { x: position.x, y: position.y },
    velocity: {
      x: Math.cos(angle) * BULLET_SPEED,
      y: Math.sin(angle) * BULLET_SPEED
    },
    lifetime: BULLET_LIFETIME,
    radius: BULLET_RADIUS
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

    // Lifetime countdown
    bullet.lifetime -= dt;
    if (bullet.lifetime <= 0) {
      bullet._remove = true;
    }

    // Wrapping
    applyWrapping(bullet);
  }
}
