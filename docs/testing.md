# Testing

VectorRen uses **Specification‑Driven Development**:  
Behavior → Tests → Code → Refinement.

Tests are not an afterthought — they are the bridge between intent and implementation.  
They encode behavior in a deterministic, assistant‑friendly format that keeps every game explainable.

This document defines how tests work, how they should be written, and how they support the VectorRen philosophy.

---

# 1. Purpose of Testing

Tests exist to:

- encode behavior specifications  
- prevent regressions  
- support refactoring  
- guide Coding Assistants  
- document intent  
- keep logic independent of rendering  

A test is not just a correctness check — it is a form of documentation.

If a test is hard to read, the behavior is unclear.  
If a test is hard to write, the design is unclear.

---

# 2. Behavior‑Driven Tests

All VectorRen tests follow the **Given / When / Then** structure.

Behavior spec (plain language):

```
Given a ship with zero velocity  
When thrust is applied  
Then its velocity increases in the direction it is facing
```

Test (escaped example):

```javascript
describe("Ship Thrust", () => {
  it("increases velocity in the facing direction", () => {
    const state = createInitialState();
    state.ship.rotation = 0;
    state.ship.velocity = { x: 0, y: 0 };

    applyThrust(state.ship, 1); // When

    expect(state.ship.velocity.x).toBeGreaterThan(0); // Then
  });
});
```

Tests should read like a story.  
They should reflect behavior, not implementation.

---

# 3. What Tests Should Cover

## 3.1 Movement
- linear motion  
- angular motion  
- acceleration  
- thrust  
- wrapping  

## 3.2 Collisions
- circle‑based overlap  
- bullet–asteroid interactions  
- splitting behavior  
- removal flags  

## 3.3 Spawning
- timers  
- event‑driven spawns  
- controlled randomness  

## 3.4 Input
- continuous input  
- discrete input  
- cooldowns  

## 3.5 Timing
- delta‑time updates  
- cooldown expiration  
- lifetime expiration  

## 3.6 State Integrity
- no DOM references in state  
- no hidden side effects  
- deterministic updates  

Tests should validate logic, not rendering.

---

# 4. What Tests Should *Not* Cover

Tests should **not** depend on:

- SVG structure  
- DOM nodes  
- CSS classes  
- transforms  
- rendering order  
- visual appearance  

Rendering is a reflection of state.  
Tests validate state and behavior.

If a test breaks because you changed the SVG, the test is wrong.

---

# 5. Test Structure

Each game includes:

```
tests/
└── behavior.spec.js
```

This file contains all behavior‑driven tests for that game.

Recommended structure:

```javascript
describe("Game Behavior", () => {
  describe("Movement", () => { /* ... */ });
  describe("Collisions", () => { /* ... */ });
  describe("Spawning", () => { /* ... */ });
  describe("Input", () => { /* ... */ });
  describe("Timing", () => { /* ... */ });
});
```

Keep tests small, focused, and readable.

---

# 6. Deterministic Testing

VectorRen tests must be deterministic.

Guidelines:

- avoid unbounded randomness  
- seed or constrain random values  
- use fixed delta times  
- avoid real timers  
- avoid relying on frame rate  

If a test passes “most of the time,” it’s broken.

---

# 7. Helper Utilities

Games may include small test helpers, such as:

- `advance(state, dt)`  
- `simulateInput(state, keys)`  
- `createTestEntity()`  

Helpers should:

- be tiny  
- be explicit  
- avoid abstraction layers  
- avoid hiding behavior  

Helpers exist to reduce noise, not to create a framework.

---

# 8. Assistant‑Friendly Tests

Coding Assistants rely on patterns.  
Tests should be written so assistants can:

- infer behavior  
- generate correct code  
- avoid hallucinating logic  
- follow naming conventions  

Guidelines:

- use consistent terminology  
- avoid synonyms  
- avoid cleverness  
- keep tests short  
- keep behavior explicit  

Assistants thrive on clarity.  
So do humans.

---

# 9. Test Anti‑Patterns

Avoid:

- testing DOM nodes  
- testing CSS  
- testing transforms directly  
- mocking everything  
- deeply nested describes  
- clever test abstractions  
- brittle numeric comparisons  
- tests that depend on rendering order  

Tests should be simple, honest, and behavior‑driven.

---

# 10. Example Test Suite (Conceptual)

```javascript
describe("Asteroid Behavior", () => {
  it("moves according to velocity", () => {
    const asteroid = createAsteroid({ x: 0, y: 0 }, { x: 1, y: 0 });
    updateAsteroid(asteroid, 1);
    expect(asteroid.position.x).toBe(1);
  });

  it("wraps around world bounds", () => {
    const asteroid = createAsteroid({ x: 110, y: 0 }, { x: 1, y: 0 });
    applyWrapping(asteroid);
    expect(asteroid.position.x).toBe(-110);
  });

  it("detects collisions with bullets", () => {
    const asteroid = createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 });
    const bullet = createBullet({ x: 0, y: 0 });
    expect(checkCollision(asteroid, bullet)).toBe(true);
  });
});
```

This is the level of clarity VectorRen expects.

---

# Final Note

Tests are not bureaucracy.  
They are the clearest expression of intent in the entire project.

Write behavior first.  
Encode it in tests.  
Let the code follow.

If the tests are clear, the game will be clear.  
If the tests are joyful, the game will be joyful.
