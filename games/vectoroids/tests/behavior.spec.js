// Vectoroids Behavior Tests
// Specification‑Driven Development: Given / When / Then

import { createInitialState, update } from "../src/core/game.js";
import { updateShip } from "../src/core/ship.js";
import { createBullet, updateBullets } from "../src/core/bullets.js";
import { createAsteroid, updateAsteroids } from "../src/core/asteroids.js";
import { checkCollision } from "../src/utils/collision.js";
import { applyWrapping } from "../src/utils/wrapping.js";

describe("Vectoroids Behavior", () => {

  // -------------------------------------------------------------
  // 1. SHIP BEHAVIOR
  // -------------------------------------------------------------
  describe("Ship Behavior", () => {

    it("rotates left and right when arrow keys are held", () => {
      const state = createInitialState();
      const dt = 1;

      state.input.left = true;
      updateShip(state.ship, state.input, dt);
      expect(state.ship.rotation).toBeLessThan(0);

      state.ship.rotation = 0;
      state.input.left = false;
      state.input.right = true;
      updateShip(state.ship, state.input, dt);
      expect(state.ship.rotation).toBeGreaterThan(0);
    });

    it("applies thrust in the facing direction", () => {
      const state = createInitialState();
      const dt = 1;

      state.ship.rotation = 0; // facing right
      state.input.thrust = true;

      const initialVx = state.ship.velocity.x;
      updateShip(state.ship, state.input, dt);

      expect(state.ship.velocity.x).toBeGreaterThan(initialVx);
    });

    it("continues moving with inertia when no thrust is applied", () => {
      const state = createInitialState();
      const dt = 1;

      state.ship.velocity = { x: 2, y: 0 };
      const initialX = state.ship.position.x;

      updateShip(state.ship, state.input, dt);
      expect(state.ship.position.x).toBe(initialX + 2);
    });

    it("wraps around world boundaries", () => {
      const state = createInitialState();
      state.ship.position.x = 120;

      applyWrapping(state.ship);
      expect(state.ship.position.x).toBeLessThanOrEqual(-100);
    });

    // ---------------------------------------------------------
    // Thrust Levels
    // ---------------------------------------------------------
    describe("Thrust Levels", () => {

      it("starts with thrustLevel 0 and no thrust flame when not thrusting", () => {
        const state = createInitialState();

        updateShip(state.ship, state.input, 0.1);

        expect(state.ship.thrusting).toBe(false);
        expect(state.ship.thrustLevel).toBe(0);
        expect(state.ship.thrustHeld).toBe(0);
      });

      it("shows thrustLevel 1 immediately when thrust is first applied (<0.2s)", () => {
        const state = createInitialState();
        state.input.thrust = true;

        updateShip(state.ship, state.input, 0.1);

        expect(state.ship.thrustLevel).toBe(1);
      });

      it("shows thrustLevel 2 after holding thrust for 0.2s–0.5s", () => {
        const state = createInitialState();
        state.input.thrust = true;

        updateShip(state.ship, state.input, 0.3);

        expect(state.ship.thrustLevel).toBe(2);
      });

      it("shows thrustLevel 3 after holding thrust for more than 0.5s", () => {
        const state = createInitialState();
        state.input.thrust = true;

        updateShip(state.ship, state.input, 0.6);

        expect(state.ship.thrustLevel).toBe(3);
      });

      it("resets thrustLevel to 0 and thrustHeld to 0 when thrust is released", () => {
        const state = createInitialState();
        state.input.thrust = true;
        updateShip(state.ship, state.input, 0.6);

        state.input.thrust = false;
        updateShip(state.ship, state.input, 0.1);

        expect(state.ship.thrustLevel).toBe(0);
        expect(state.ship.thrustHeld).toBe(0);
      });

      it("accumulates thrustHeld across multiple update calls", () => {
        const state = createInitialState();
        state.input.thrust = true;

        updateShip(state.ship, state.input, 0.1);
        updateShip(state.ship, state.input, 0.1);
        updateShip(state.ship, state.input, 0.1);

        // 0.3s total → level 2
        expect(state.ship.thrustHeld).toBeCloseTo(0.3, 5);
        expect(state.ship.thrustLevel).toBe(2);
      });

      it("restarts from thrustLevel 1 after releasing and re-applying thrust", () => {
        const state = createInitialState();
        state.input.thrust = true;
        updateShip(state.ship, state.input, 0.6); // level 3

        state.input.thrust = false;
        updateShip(state.ship, state.input, 0.1); // reset

        state.input.thrust = true;
        updateShip(state.ship, state.input, 0.05); // re-apply briefly

        expect(state.ship.thrustLevel).toBe(1);
      });

    });

  });

  // -------------------------------------------------------------
  // 2. BULLET BEHAVIOR
  // -------------------------------------------------------------
  describe("Bullet Behavior", () => {

    it("moves forward at a constant speed", () => {
      const bullet = createBullet({ x: 0, y: 0 }, 0);
      const dt = 0.1; // small dt — avoids wrapping past world boundary

      updateBullets([bullet], dt);
      expect(bullet.position.x).toBeGreaterThan(0);
    });

    it("expires after its lifetime", () => {
      const bullet = createBullet({ x: 0, y: 0 }, 0);
      bullet.lifetime = 0.01;

      updateBullets([bullet], 1);
      expect(bullet._remove).toBe(true);
    });

    it("wraps around world boundaries", () => {
      const bullet = createBullet({ x: 150, y: 0 }, 0);
      applyWrapping(bullet);
      expect(bullet.position.x).toBeLessThanOrEqual(-100);
    });

    it("is created at the ship's position when input.fire is true", () => {
      // Spec §2.1: Given the player presses Space, Then a new bullet is created
      // at the ship's position and direction
      const state = createInitialState();
      state.phase = "playing";
      state.asteroids = []; // no asteroids — prevent collision interference
      state.input.fire = true;

      update(state, 0); // dt=0 — no movement, so position check is exact

      expect(state.bullets.length).toBeGreaterThan(0);
      expect(state.bullets[0].position.x).toBeCloseTo(state.ship.position.x, 1);
      expect(state.bullets[0].position.y).toBeCloseTo(state.ship.position.y, 1);
    });
  });

  // -------------------------------------------------------------
  // 3. ASTEROID BEHAVIOR
  // -------------------------------------------------------------
  describe("Asteroid Behavior", () => {

    it("moves according to its velocity", () => {
      const asteroid = createAsteroid({ x: 0, y: 0 }, { x: 3, y: 0 }, "large");
      updateAsteroids([asteroid], 1);
      expect(asteroid.position.x).toBe(3);
    });

    it("wraps around world boundaries", () => {
      const asteroid = createAsteroid({ x: 200, y: 0 }, { x: 0, y: 0 }, "large");
      applyWrapping(asteroid);
      expect(asteroid.position.x).toBeLessThanOrEqual(-100);
    });

    it("splits into smaller asteroids when destroyed", () => {
      const asteroid = createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "large");
      asteroid._remove = true;

      const state = createInitialState();
      state.phase = "playing";
      state.asteroids = [asteroid];

      update(state, 0); // splitting handled in cleanup

      expect(state.asteroids.length).toBeGreaterThan(0);
    });
  });

  // -------------------------------------------------------------
  // 4. COLLISION BEHAVIOR
  // -------------------------------------------------------------
  describe("Collision Behavior", () => {

    it("detects bullet–asteroid collisions", () => {
      const asteroid = createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "large");
      const bullet = createBullet({ x: 0, y: 0 }, 0);

      expect(checkCollision(asteroid, bullet)).toBe(true);
    });

    it("removes bullet and asteroid on collision", () => {
      const state = createInitialState();
      state.phase = "playing";

      const asteroid = createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "large");
      const bullet = createBullet({ x: 0, y: 0 }, 0);

      state.asteroids = [asteroid];
      state.bullets = [bullet];

      update(state, 0);

      // cleanupEntities runs inside update — check arrays, not _remove flags
      expect(state.bullets).not.toContain(bullet);
      expect(state.asteroids).not.toContain(asteroid);
    });

    it("reduces lives when ship collides with an asteroid", () => {
      const state = createInitialState();
      state.phase = "playing";

      state.ship.position = { x: 0, y: 0 };
      state.asteroids = [
        createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "large")
      ];

      const initialLives = state.lives;
      update(state, 0);

      expect(state.lives).toBe(initialLives - 1);
    });
  });

  // -------------------------------------------------------------
  // 5. GAME STATE & RESTART
  // -------------------------------------------------------------
  describe("Game State & Restart", () => {

    it("resets world after ship destruction", () => {
      const state = createInitialState();
      state.phase = "playing";

      state.ship.position = { x: 0, y: 0 };
      state.asteroids = [
        createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "large")
      ];

      update(state, 0);

      expect(state.bullets.length).toBe(0);
      expect(state.asteroids.length).toBeGreaterThan(0);
    });

    it("enters game over state when last life is lost", () => {
      // Spec §5.3: Given the player has zero lives remaining,
      // When the ship is destroyed, Then the game enters the Game Over state
      const state = createInitialState();
      state.phase = "playing";
      state.lives = 1;
      state.ship.position = { x: 0, y: 0 };
      state.asteroids = [
        createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "large")
      ];

      update(state, 0);

      expect(state.lives).toBe(0);
      expect(state.gameOver).toBe(true);
    });
  });

});
