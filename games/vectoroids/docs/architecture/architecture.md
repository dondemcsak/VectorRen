# Vectoroids Architecture

Vectoroids is a small, self‑contained game built on the VectorRen philosophy:  
**simple architecture, clear behavior, SVG as the renderer, and no hidden machinery.**

This document describes the internal architecture of Vectoroids — the state model, update pipeline, rendering strategy, and entity definitions that make the game predictable, readable, and assistant‑friendly.

---

# 1. Architectural Goals

Vectoroids architecture is designed to be:

- **small** — readable in one sitting  
- **transparent** — no clever abstractions  
- **deterministic** — same inputs → same outputs  
- **SVG‑first** — transforms, not attributes  
- **assistant‑friendly** — consistent naming and patterns  
- **testable** — behavior defined before code  

The architecture exists to support the behavior specs, not the other way around.

---

# 2. World Model

Vectoroids uses a simple, explicit world state object.

## 2.1 World State Shape

```javascript
{
  ship: { ... },
  asteroids: [ ... ],
  bullets: [ ... ],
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
}
```

The world state contains **no DOM references**.  
Rendering is derived from state, not embedded in it.

---

# 3. Entity Definitions

## 3.1 Ship

```javascript
{
  position: { x, y },
  velocity: { x, y },
  rotation: 0,
  radius: SHIP_RADIUS,
  cooldown: 0,
  thrusting: false
}
```

The ship is a simple physics body with rotation and thrust.

## 3.2 Asteroid

```javascript
{
  id: number,
  position: { x, y },
  velocity: { x, y },
  rotation: 0,
  radius: 9 | 6 | 3,
  size: "large" | "medium" | "small"
}
```

Asteroids differ only by radius and splitting behavior.

## 3.3 Bullet

```javascript
{
  id: number,
  position: { x, y },
  velocity: { x, y },
  lifetime: remainingSeconds,
  radius: BULLET_RADIUS
}
```

Bullets are short‑lived, fast‑moving entities.

---

# 4. Update Loop

Vectoroids uses the standard VectorRen loop:

1. Compute delta time  
2. Update state  
3. Render transforms  
4. Request next frame  

## 4.1 Delta Time

```javascript
const dt = (timestamp - lastTimestamp) / 1000;
```

All movement is scaled by `dt` for consistent behavior across frame rates.

---

# 5. State Update Pipeline

The update pipeline is intentionally linear and predictable.

```javascript
function update(state, dt) {
  updateShip(state.ship, state.input, dt);
  handleFiring(state);
  updateBullets(state.bullets, dt);
  updateAsteroids(state.asteroids, dt);
  handleCollisions(state);
  cleanupEntities(state);
}
```

Each step is small, explicit, and testable.

---

# 6. Ship Update

## 6.1 Rotation

```
Given input.left or input.right
When updating the ship
Then rotation changes by a fixed angular speed
```

## 6.2 Thrust

```
Given input.thrust is true
When updating the ship
Then velocity increases along the facing direction
```

## 6.3 Movement

```
Given velocity
When updating the ship
Then position += velocity * dt
```

## 6.4 Wrapping

The ship wraps cleanly across world boundaries.

---

# 7. Bullet Update

## 7.1 Movement

```
Given a bullet with velocity
When updating
Then position += velocity * dt
```

## 7.2 Lifetime

```
Given a bullet with lifetime
When lifetime <= 0
Then the bullet is removed
```

## 7.3 Wrapping

Bullets wrap just like the ship and asteroids.

---

# 8. Asteroid Update

## 8.1 Movement

```
Given an asteroid with velocity
When updating
Then position += velocity * dt
```

## 8.2 Wrapping

Asteroids wrap across all boundaries.

## 8.3 Splitting

```
Given a large or medium asteroid is destroyed
When splitting is applied
Then two smaller asteroids are created with new velocities
```

---

# 9. Collision System

Vectoroids uses simple circle‑based collision detection