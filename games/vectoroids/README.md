# Vectoroids

Vectoroids is the first game in the VectorRen collection — a modern, SVG‑powered riff on the golden age of vector arcades. It’s intentionally small, intentionally readable, and intentionally joyful. This game exists to prove the template, demonstrate the philosophy, and show how far you can push SVG when you treat it like a real rendering engine.

If you want to understand how VectorRen works, start here.

---

# Overview

Vectoroids is built around three core ideas:

1. **SVG is the renderer**  
   Every asteroid, bullet, and ship is an SVG node you can inspect in DevTools.  
   No canvas. No WebGL. No tricks.

2. **Behavior is defined in plain language**  
   Given / When / Then specifications describe how the game works before any code is written.

3. **The game loop is simple and explainable**  
   Update state → render transforms → repeat.  
   No abstractions. No hidden machinery.

Vectoroids is a teaching tool disguised as a tiny arcade game.

---

# Controls

- **Left / Right Arrow** or **A / D** — rotate the ship  
- **Up Arrow** or **W** — thrust  
- **Space** — fire  
- **R** — restart  

The controls are intentionally minimal — just enough to feel like the classic arcade era without drifting into complexity.  
If you want to add gamepad support, follow the template and keep it clean.

---

# Folder Structure

```plaintext
vectoroids/
├── index.html
├── game.js          ← public API re-exports (for test harness)
├── game.css
├── assets/
├── docs/
│   ├── architecture/
│   ├── design/
│   └── specs/
├── src/
│   ├── core/        ← game.js, ship.js, asteroids.js, bullets.js
│   ├── svg/         ← render.js, svg-helpers.js
│   ├── input/       ← keyboard.js
│   └── utils/       ← collision.js, vector.js, wrapping.js
├── tests/
│   └── behavior.spec.js
└── README.md
```

The source is split into focused modules under `src/`.  
Each module is small, single-purpose, and readable in one sitting.

---

# SVG Architecture

Vectoroids uses a shallow, intentional SVG scene graph:

- The root `<svg>` defines the world space.  
- A single `<g>` contains all world entities.  
- Each ship, asteroid, and bullet is its own group.  
- Motion is expressed through transforms, not attribute mutation.  
- Shapes may be defined in `<defs>` and reused with `<use>`.

This keeps the DOM stable, debuggable, and easy to reason about — a core VectorRen value.

---

# Game Loop

Vectoroids follows the standard VectorRen loop:

1. Compute elapsed time.  
2. Update the game state.  
3. Apply transforms to reflect the updated state.  
4. Request the next animation frame.

The loop is intentionally predictable.  
Nothing is hidden, nothing is clever for its own sake, and nothing requires a framework to understand.

---

# Behavior Specifications

Vectoroids uses Specification‑Driven Development.  
Behavior is defined in Given / When / Then form.

Examples:

- **Ship Thrust**  
  ```
  Given a ship facing a direction  
  When thrust is applied  
  Then its velocity increases along that direction
  ```

- **Asteroid Movement**  
  ```
  Given an asteroid with a known velocity  
  When one second of game time passes  
  Then its position updates by that velocity
  ```

- **Bullet–Asteroid Collision**  
  ```
  Given a bullet and an asteroid on a collision path  
  When their bounding circles overlap  
  Then both are removed and the score increases
  ```

These specifications live in the behavior test file and serve as the source of truth for how the game behaves.

---

# Implementation Notes

- No dependencies  
- No build step  
- No frameworks  
- No shared engine  
- No magic  
- No clever abstractions  

Vectoroids is intentionally transparent.  
If something feels clever, simplify it.  
If something feels heavy, remove it.

---

# Future Ideas

These are optional and should only be added if they preserve clarity:

- Hyperspace jump  
- Alternative asteroid splitting patterns  
- Particle‑style explosion effects  
- Neon glow filters  
- High‑score persistence  
- Gamepad support  
- “Vector‑CRT” style bloom or scanline effects (tastefully applied)

The goal is to keep the game fun and the code explainable.

---

# Final Note

Vectoroids is the opening act of VectorRen — a small, sharp demonstration of what SVG can do when treated as a real rendering engine.  
It’s a love letter to the vector‑arcade era and a blueprint for building modern, readable, assistant‑friendly games.

Build with clarity.  
Keep it joyful.  
Let the vectors shine.
