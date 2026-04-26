# Vectoroids Behavior Specification

Vectoroids uses **Specification‑Driven Development**.  
All behavior is defined in plain language using **Given / When / Then**.  
These specifications are the source of truth for tests and implementation.

This document describes the complete expected behavior of the game.

---

# 1. Ship Behavior

## 1.1 Rotation
```
Given a ship with a current rotation
When the player holds the left or right arrow key
Then the ship rotates at a constant angular speed
```

## 1.2 Thrust
```
Given a ship facing a direction
When the player holds the up arrow key
Then the ship’s velocity increases along that direction
```

## 1.3 Inertia
```
Given a ship with a non-zero velocity
When no thrust is applied
Then the ship continues moving according to its velocity
```

## 1.4 Friction (Optional)
```
Given a ship with velocity
When time advances
Then a small damping factor may reduce velocity over time
```

## 1.5 Wrapping
```
Given the ship moves beyond a world boundary
When wrapping is applied
Then it reappears on the opposite side of the world
```

---

# 2. Bullet Behavior

## 2.1 Firing
```
Given the player presses Space
When the ship fires a bullet
Then a new bullet is created at the ship’s position and direction
```

## 2.2 Bullet Velocity
```
Given a bullet is created
When time advances
Then the bullet moves forward at a constant speed
```

## 2.3 Bullet Lifetime
```
Given a bullet has existed longer than its lifetime
When the lifetime expires
Then the bullet is removed from the world
```

## 2.4 Bullet Wrapping
```
Given a bullet crosses a world boundary
When wrapping is applied
Then it reappears on the opposite side
```

---

# 3. Asteroid Behavior

## 3.1 Initial Spawn
```
Given the game starts
When asteroids are spawned
Then they appear at random positions with random velocities
```

## 3.2 Movement
```
Given an asteroid with velocity
When time advances
Then its position updates according to its velocity
```

## 3.3 Wrapping
```
Given an asteroid crosses a world boundary
When wrapping is applied
Then it reappears on the opposite side
```

## 3.4 Splitting
```
Given a large asteroid is destroyed
When splitting behavior is applied
Then two smaller asteroids are created with new velocities
```

## 3.5 Small Asteroid Destruction
```
Given a small asteroid is destroyed
When splitting behavior is applied
Then no further asteroids are created
```

---

# 4. Collision Behavior

## 4.1 Bullet–Asteroid Collision
```
Given a bullet and an asteroid overlap
When their collision radii intersect
Then both are removed and the score increases
```

## 4.2 Ship–Asteroid Collision
```
Given the ship and an asteroid overlap
When their collision radii intersect
Then the ship loses a life and the world resets
```

## 4.3 Collision Detection Rules
```
Given two entities with positions and radii
When checking for collision
Then a collision occurs if distance < sum of radii
```

---

# 5. Scoring & Lives

## 5.1 Score Increase
```
Given a bullet destroys an asteroid
When the asteroid is removed
Then the score increases by an amount based on asteroid size
```

## 5.2 Losing a Life
```
Given the ship collides with an asteroid
When the collision occurs
Then the player loses one life
```

## 5.3 Game Over
```
Given the player has zero lives remaining
When the ship is destroyed
Then the game enters the Game Over state
```

---

# 6. Game State & Restart

## 6.1 Reset After Ship Destruction
```
Given the ship is destroyed
When the world resets
Then all bullets are cleared and asteroids respawn
```

## 6.2 Restart Key
```
Given the player presses R
When restart is triggered
Then the entire game resets to its initial state
```

---

# 7. Timing & Update Rules

## 7.1 Delta Time
```
Given two animation frames
When computing movement
Then all motion is scaled by elapsed time
```

## 7.2 Deterministic Updates
```
Given the same initial state and inputs
When the game updates
Then the resulting state is identical
```

---

# 8. Optional Enhancements (If Implemented)

## 8.1 Hyperspace
```
Given the player activates hyperspace
When the ship teleports
Then it reappears at a random safe location
```

## 8.2 Particle Explosions
```
Given an asteroid is destroyed
When particle effects are enabled
Then a burst of particles appears briefly
```

---

# Final Note

These behavior specifications define **exactly** how Vectoroids should behave.  
They are the contract between design, tests, and implementation.  
If the code disagrees with this document, the code is wrong.

Build with clarity.  
Test with intention.  
Let the behavior lead the way.
