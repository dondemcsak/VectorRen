// ---------------------------------------------------------------------------
// Vectoroids — Public Game API
// Re-exports the game factory and core utilities for the test harness.
// The test harness imports from this file via:
//   import * as Game from "../../../games/vectoroids/game.js"
// ---------------------------------------------------------------------------

export { create, createInitialState, update } from "./src/core/game.js";
export { createShip } from "./src/core/ship.js";
export { createAsteroid } from "./src/core/asteroids.js";
export { createBullet } from "./src/core/bullets.js";
