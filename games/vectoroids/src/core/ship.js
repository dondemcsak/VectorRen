// ---------------------------------------------------------------------------
// Ship Entity
// Handles rotation, thrust, inertia, and cooldown.
// ---------------------------------------------------------------------------

import { applyWrapping } from "../utils/wrapping.js";

// Constants
export const SHIP_RADIUS = 5;
const ROTATION_SPEED = 180; // degrees per second
const THRUST_ACCEL = 60;    // units per second^2
const FRICTION = 0.0;       // optional damping (0 = classic Asteroids)
const FIRE_COOLDOWN = 0.25; // seconds

// ---------------------------------------------------------------------------
// 1. CREATE SHIP
// ---------------------------------------------------------------------------

export function createShip() {
  return {
    position: { x: 0, y: 0 },
    velocity: { x: 0, y: 0 },
    rotation: 0,
    radius: SHIP_RADIUS,
    cooldown: 0,
    thrusting: false,
    thrustHeld: 0,   // seconds thrust has been held continuously
    thrustLevel: 0   // 0=off, 1=small, 2=medium, 3=large
  };
}

// ---------------------------------------------------------------------------
// 2. UPDATE SHIP
// ---------------------------------------------------------------------------

export function updateShip(ship, input, dt) {
  handleRotation(ship, input, dt);
  handleThrust(ship, input, dt);
  handleMovement(ship, dt);
  handleCooldown(ship, dt);
  applyWrapping(ship);
}

// ---------------------------------------------------------------------------
// 3. ROTATION
// ---------------------------------------------------------------------------

function handleRotation(ship, input, dt) {
  if (input.left) {
    ship.rotation -= ROTATION_SPEED * dt;
  }
  if (input.right) {
    ship.rotation += ROTATION_SPEED * dt;
  }
}

// ---------------------------------------------------------------------------
// 4. THRUST
// ---------------------------------------------------------------------------

function handleThrust(ship, input, dt) {
  ship.thrusting = input.thrust;

  if (!input.thrust) {
    ship.thrustHeld = 0;
    ship.thrustLevel = 0;
    return;
  }

  ship.thrustHeld += dt;

  // Flame grows the longer thrust is held: small → medium → large
  if (ship.thrustHeld < 0.2) {
    ship.thrustLevel = 1;
  } else if (ship.thrustHeld < 0.5) {
    ship.thrustLevel = 2;
  } else {
    ship.thrustLevel = 3;
  }

  const angleRad = (ship.rotation * Math.PI) / 180;
  ship.velocity.x += Math.cos(angleRad) * THRUST_ACCEL * dt;
  ship.velocity.y += Math.sin(angleRad) * THRUST_ACCEL * dt;
}

// ---------------------------------------------------------------------------
// 5. MOVEMENT + INERTIA
// ---------------------------------------------------------------------------

function handleMovement(ship, dt) {
  // Optional friction
  if (FRICTION > 0) {
    ship.velocity.x *= 1 - FRICTION * dt;
    ship.velocity.y *= 1 - FRICTION * dt;
  }

  ship.position.x += ship.velocity.x * dt;
  ship.position.y += ship.velocity.y * dt;
}

// ---------------------------------------------------------------------------
// 6. FIRE COOLDOWN
// ---------------------------------------------------------------------------

function handleCooldown(ship, dt) {
  if (ship.cooldown > 0) {
    ship.cooldown -= dt;
  }
}

export function canFire(ship) {
  return ship.cooldown <= 0;
}

export function resetCooldown(ship) {
  ship.cooldown = FIRE_COOLDOWN;
}
