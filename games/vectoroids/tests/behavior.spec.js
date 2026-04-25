// Vectoroids Behavior Tests
// Specification‑Driven Development: Given / When / Then

import { createInitialState, update } from "../src/core/game.js";
import { updateShip } from "../src/core/ship.js";
import { createBullet, updateBullets } from "../src/core/bullets.js";
import { createAsteroid, updateAsteroids } from "../src/core/asteroids.js";
import { checkCollision } from "../src/utils/collision.js";
import { applyWrapping } from "../src/utils/wrapping.js";
import { createDebris, updateDebris, isDebrisExpired, DEBRIS_LIFETIME } from "../src/effects/debris.js";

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
  // 2. SHIP DESTRUCTION & DEBRIS
  // -------------------------------------------------------------
  describe("Ship Destruction & Debris", () => {

    it("creates exactly 4 debris segments from the ship hull", () => {
      const state = createInitialState();
      const debris = createDebris(state.ship);

      expect(debris).toHaveLength(4);
    });

    it("positions debris segments in world space at the ship's location", () => {
      const ship = { position: { x: 10, y: 20 }, rotation: 0 };
      const debris = createDebris(ship);

      // All endpoints should be close to the ship's world position (within ship size)
      for (const piece of debris) {
        expect(Math.abs(piece.x1 - 10)).toBeLessThan(20);
        expect(Math.abs(piece.y1 - 20)).toBeLessThan(20);
        expect(Math.abs(piece.x2 - 10)).toBeLessThan(20);
        expect(Math.abs(piece.y2 - 20)).toBeLessThan(20);
      }
    });

    it("each debris piece starts with the full lifetime", () => {
      const state = createInitialState();
      const debris = createDebris(state.ship);

      for (const piece of debris) {
        expect(piece.lifetime).toBeCloseTo(DEBRIS_LIFETIME);
      }
    });

    it("updateDebris moves segment endpoints by their velocities", () => {
      const state = createInitialState();
      const debris = createDebris(state.ship);
      const before = debris.map(p => ({ x1: p.x1, y1: p.y1, x2: p.x2, y2: p.y2 }));

      updateDebris(debris, 0.5);

      // At least one endpoint should have moved
      const anyMoved = debris.some((p, i) =>
        p.x1 !== before[i].x1 || p.y1 !== before[i].y1
      );
      expect(anyMoved).toBe(true);
    });

    it("updateDebris preserves each segment's length (segments do not stretch)", () => {
      const segLen = (p) => Math.hypot(p.x2 - p.x1, p.y2 - p.y1);
      const state = createInitialState();
      const debris = createDebris(state.ship);
      const before = debris.map(segLen);

      updateDebris(debris, 1.0);

      debris.forEach((p, i) => {
        expect(segLen(p)).toBeCloseTo(before[i], 5);
      });
    });

    it("updateDebris decrements lifetime by dt", () => {
      const state = createInitialState();
      const debris = createDebris(state.ship);

      updateDebris(debris, 1.0);

      for (const piece of debris) {
        expect(piece.lifetime).toBeCloseTo(DEBRIS_LIFETIME - 1.0);
      }
    });

    it("isDebrisExpired returns false while any piece has lifetime > 0", () => {
      const state = createInitialState();
      const debris = createDebris(state.ship);

      expect(isDebrisExpired(debris)).toBe(false);
    });

    it("isDebrisExpired returns true when all pieces have expired", () => {
      const state = createInitialState();
      const debris = createDebris(state.ship);
      debris.forEach(p => { p.lifetime = -0.1; });

      expect(isDebrisExpired(debris)).toBe(true);
    });

    it("ship collision transitions to 'dying' phase and creates debris", () => {
      const state = createInitialState();
      state.phase = "playing";
      state.ship.position = { x: 0, y: 0 };
      state.asteroids = [createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "large")];

      update(state, 0);

      expect(state.phase).toBe("dying");
      expect(state.debris).toHaveLength(4);
    });

    it("ship is destroyed when it flies into its own bullet (friendly fire)", () => {
      const state = createInitialState();
      state.phase = "playing";
      state.asteroids = [];

      // Place a bullet directly on the ship with grace period already expired
      const bullet = createBullet(state.ship.position, 0);
      bullet.graceTime = 0;
      state.bullets = [bullet];

      update(state, 0);

      expect(state.phase).toBe("dying");
      expect(state.debris).toHaveLength(4);
    });

    it("newly fired bullets cannot immediately destroy the ship (grace period)", () => {
      const state = createInitialState();
      state.phase = "playing";
      state.asteroids = [];

      const bullet = createBullet(state.ship.position, 0);
      // graceTime still positive — should not trigger friendly fire
      expect(bullet.graceTime).toBeGreaterThan(0);
      state.bullets = [bullet];

      update(state, 0);

      expect(state.phase).toBe("playing");
    });

    it("during dying phase, asteroids continue moving but ship does not update", () => {
      const state = createInitialState();
      state.phase = "dying";
      state.debris = createDebris(state.ship);
      const asteroid = createAsteroid({ x: 0, y: 0 }, { x: 5, y: 0 }, "large");
      state.asteroids = [asteroid];
      const shipX = state.ship.position.x;

      update(state, 1);

      expect(asteroid.position.x).toBeGreaterThan(0); // asteroid moved
      expect(state.ship.position.x).toBe(shipX);      // ship did not move
    });

    it("during dying phase, bullets continue moving", () => {
      const state = createInitialState();
      state.phase = "dying";
      state.debris = createDebris(state.ship);
      const bullet = createBullet({ x: 0, y: 0 }, 0); // facing right
      state.bullets = [bullet];

      update(state, 0.1);

      expect(bullet.position.x).toBeGreaterThan(0); // bullet moved
    });

    it("does not respawn ship while bullets are still in flight", () => {
      const state = createInitialState();
      state.phase = "dying";
      state.lives = 2;
      state.debris = createDebris(state.ship);
      state.debris.forEach(p => { p.lifetime = -0.1; }); // debris expired

      const bullet = createBullet({ x: 0, y: 0 }, 0);
      state.bullets = [bullet]; // bullet still alive

      update(state, 0);

      expect(state.phase).toBe("dying"); // should NOT have respawned yet
    });

    it("transitions from 'dying' to 'respawning' when debris and bullets expire", () => {
      const state = createInitialState();
      state.phase = "dying";
      state.lives = 2;
      state.debris = createDebris(state.ship);
      state.debris.forEach(p => { p.lifetime = -0.1; }); // pre-expire

      update(state, 0);

      expect(state.phase).toBe("respawning");
      expect(state.debris).toHaveLength(0);
    });

    it("transitions from 'dying' to 'gameover' when debris expires with 0 lives", () => {
      const state = createInitialState();
      state.phase = "dying";
      state.lives = 0;
      state.gameOver = true;
      state.debris = createDebris(state.ship);
      state.debris.forEach(p => { p.lifetime = -0.1; }); // pre-expire

      update(state, 0);

      expect(state.phase).toBe("gameover");
    });

    it("does not reset asteroids when ship respawns — they continue from where they were", () => {
      const state = createInitialState();
      state.phase = "dying";
      state.lives = 2;
      // Place an asteroid far from centre so the spawn is safe
      const asteroid = createAsteroid({ x: 80, y: 80 }, { x: 0, y: 0 }, "large");
      state.asteroids = [asteroid];
      state.debris = createDebris(state.ship);
      state.debris.forEach(p => { p.lifetime = -0.1; }); // pre-expire

      update(state, 0); // dying → respawning
      update(state, 0); // respawning → playing (centre clear)

      expect(state.phase).toBe("playing");
      expect(state.asteroids).toContain(asteroid); // same asteroid, not a reset
    });

    it("does not respawn ship while an asteroid is near the centre", () => {
      const state = createInitialState();
      state.phase = "respawning";
      state.lives = 2;
      // Place asteroid on top of spawn point
      state.asteroids = [createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "large")];

      update(state, 0);

      expect(state.phase).toBe("respawning");
    });

    it("respawns ship at the centre once the spawn point is clear", () => {
      const state = createInitialState();
      state.phase = "respawning";
      state.lives = 2;
      // Asteroid safely far from centre
      state.asteroids = [createAsteroid({ x: 80, y: 80 }, { x: 0, y: 0 }, "large")];

      update(state, 0);

      expect(state.phase).toBe("playing");
      expect(state.ship.position.x).toBe(0);
      expect(state.ship.position.y).toBe(0);
    });

    it("asteroids keep moving during respawning phase", () => {
      const state = createInitialState();
      state.phase = "respawning";
      // Asteroid near centre (unsafe), moving away
      const asteroid = createAsteroid({ x: 5, y: 0 }, { x: 50, y: 0 }, "large");
      state.asteroids = [asteroid];

      update(state, 0.5);

      expect(asteroid.position.x).toBeGreaterThan(5); // asteroid moved
    });

  });

  // -------------------------------------------------------------
  // 3. BULLET BEHAVIOR
  // -------------------------------------------------------------
  describe("Bullet Behavior", () => {

    it("moves forward at a constant speed", () => {
      const bullet = createBullet({ x: 0, y: 0 }, 0);
      const dt = 0.1; // small dt — avoids wrapping past world boundary

      updateBullets([bullet], dt);
      expect(bullet.position.x).toBeGreaterThan(0);
    });

    it("inherits ship momentum so it cannot fall behind a fast-moving ship", () => {
      // Ship facing right (rotation=0) with rightward velocity
      const shipVelocity = { x: 50, y: 0 };
      const bulletWithMomentum    = createBullet({ x: 0, y: 0 }, 0, shipVelocity);
      const bulletWithoutMomentum = createBullet({ x: 0, y: 0 }, 0);

      expect(bulletWithMomentum.velocity.x).toBeGreaterThan(bulletWithoutMomentum.velocity.x);
      expect(bulletWithMomentum.velocity.y).toBeCloseTo(bulletWithoutMomentum.velocity.y, 5);
    });

    it("bullet fired with no ship velocity has the same speed as before", () => {
      const bulletDefault  = createBullet({ x: 0, y: 0 }, 0);
      const bulletExplicit = createBullet({ x: 0, y: 0 }, 0, { x: 0, y: 0 });

      expect(bulletDefault.velocity.x).toBeCloseTo(bulletExplicit.velocity.x, 5);
      expect(bulletDefault.velocity.y).toBeCloseTo(bulletExplicit.velocity.y, 5);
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
  // 4. ASTEROID BEHAVIOR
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
  // 5. COLLISION BEHAVIOR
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
  // 6. GAME STATE & RESTART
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

    it("transitions to gameover phase once dying debris and bullets clear", () => {
      const state = createInitialState();
      state.phase = "dying";
      state.lives = 0;
      state.gameOver = true;
      state.debris = createDebris(state.ship);
      state.debris.forEach(p => { p.lifetime = -0.1; }); // pre-expire

      update(state, 0);

      expect(state.phase).toBe("gameover");
    });

    it("keeps asteroids drifting during gameover phase", () => {
      const state = createInitialState();
      state.phase = "gameover";
      const asteroid = createAsteroid({ x: 0, y: 0 }, { x: 5, y: 0 }, "large");
      state.asteroids = [asteroid];

      update(state, 1);

      expect(asteroid.position.x).toBeGreaterThan(0);
    });

    it("resets game and returns to playing when Space is pressed on gameover screen", () => {
      const state = createInitialState();
      state.phase = "gameover";
      state.score = 1500;
      state.lives = 0;
      state.gameOver = true;
      state.input.fire = true;

      update(state, 0);

      expect(state.phase).toBe("playing");
      expect(state.score).toBe(0);
      expect(state.lives).toBe(5);
      expect(state.gameOver).toBe(false);
    });
  });

  // -------------------------------------------------------------
  // 7. SCORING
  // -------------------------------------------------------------
  describe("Scoring", () => {

    it("starts at zero", () => {
      const state = createInitialState();

      expect(state.score).toBe(0);
    });

    it("awards 20 points for destroying a large asteroid", () => {
      const state = createInitialState();
      state.phase = "playing";
      state.asteroids = [createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "large")];
      state.bullets  = [createBullet({ x: 0, y: 0 }, 0)];

      update(state, 0);

      expect(state.score).toBe(20);
    });

    it("awards 50 points for destroying a medium asteroid", () => {
      const state = createInitialState();
      state.phase = "playing";
      state.asteroids = [createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "medium")];
      state.bullets  = [createBullet({ x: 0, y: 0 }, 0)];

      update(state, 0);

      expect(state.score).toBe(50);
    });

    it("awards 100 points for destroying a small asteroid", () => {
      const state = createInitialState();
      state.phase = "playing";
      state.asteroids = [createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "small")];
      state.bullets  = [createBullet({ x: 0, y: 0 }, 0)];

      update(state, 0);

      expect(state.score).toBe(100);
    });

    it("accumulates score across multiple kills", () => {
      const state = createInitialState();
      state.phase = "playing";
      // Place two asteroids and two bullets at the same spot
      state.asteroids = [
        createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "large"),
        createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "small"),
      ];
      state.bullets = [
        createBullet({ x: 0, y: 0 }, 0),
        createBullet({ x: 0, y: 0 }, 90),
      ];

      update(state, 0);

      expect(state.score).toBe(120); // 20 + 100
    });

    it("preserves score across ship death", () => {
      const state = createInitialState();
      state.phase = "playing";
      state.lives = 3;
      // First earn some score
      state.asteroids = [createAsteroid({ x: 50, y: 50 }, { x: 0, y: 0 }, "medium")];
      state.bullets   = [createBullet({ x: 50, y: 50 }, 0)];
      update(state, 0);
      expect(state.score).toBe(50);

      // Now kill the ship
      state.ship.position = { x: 0, y: 0 };
      state.asteroids = [createAsteroid({ x: 0, y: 0 }, { x: 0, y: 0 }, "large")];
      update(state, 0);

      expect(state.score).toBe(50); // score unchanged by dying
    });

  });

  // -------------------------------------------------------------
  // 8. WAVE PROGRESSION
  // -------------------------------------------------------------
  describe("Wave Progression", () => {

    it("starts on wave 1 with waveDelay 0", () => {
      const state = createInitialState();

      expect(state.wave).toBe(1);
      expect(state.waveDelay).toBe(0);
    });

    it("does not start the countdown while asteroids remain", () => {
      const state = createInitialState();
      state.phase = "playing";
      state.asteroids = [createAsteroid({ x: 50, y: 50 }, { x: 0, y: 0 }, "large")];

      update(state, 1);

      expect(state.waveDelay).toBe(0);
      expect(state.wave).toBe(1);
    });

    it("starts a 2-second countdown when the field is cleared", () => {
      const state = createInitialState();
      state.phase = "playing";
      state.asteroids = [];
      state.bullets = [];

      update(state, 0.5);

      expect(state.waveDelay).toBeGreaterThan(0);
    });

    it("does not spawn the next wave before the 2-second countdown expires", () => {
      const state = createInitialState();
      state.phase = "playing";
      state.asteroids = [];
      state.bullets = [];

      update(state, 1); // 1 second — countdown still running

      expect(state.wave).toBe(1);
      expect(state.asteroids).toHaveLength(0);
    });

    it("spawns the next wave after the countdown expires", () => {
      const state = createInitialState();
      state.phase = "playing";
      state.asteroids = [];
      state.bullets = [];

      update(state, 3); // exceeds 2-second delay

      expect(state.wave).toBe(2);
      expect(state.asteroids.length).toBeGreaterThan(0);
    });

    it("wave 2 has one more large asteroid than wave 1", () => {
      const state = createInitialState();
      state.phase = "playing";
      state.wave = 1;
      state.asteroids = [];
      state.bullets = [];

      update(state, 3); // trigger wave 2

      // wave 1 starts with count = 3 + 1 = 4; wave 2 = 3 + 2 = 5
      expect(state.asteroids.length).toBe(5);
    });

    it("wave 2 asteroids move 10% faster than wave 1", () => {
      const state = createInitialState();
      state.phase = "playing";
      state.wave = 1;
      state.asteroids = [];
      state.bullets = [];

      update(state, 3); // trigger wave 2

      // speedMultiplier for wave 2 = 1.1^1 = 1.1
      for (const asteroid of state.asteroids) {
        expect(asteroid.speedMultiplier).toBeCloseTo(1.1, 5);
      }
    });

  });

});
