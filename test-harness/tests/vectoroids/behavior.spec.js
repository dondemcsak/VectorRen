//
// Vectoroids — Behavior Test Scaffold
// Mirrors specs/behavior-spec.md using Given / When / Then structure.
// Deterministic, assistant-friendly, and ready for incremental filling.
//

import { describe, it, beforeEach, expect } from "vitest";

import { svgRoot, circle, asteroidFixture } from "../../src/svg/fixtures.js";
import { clearDOM, attachToBody } from "../../src/helpers/dom.js";
import { vec } from "../../src/svg/geometry.js";
import { parseTransform } from "../../src/svg/parsing.js";

// The game module under test (once implemented)
import * as Game from "../../../games/vectoroids/game.js";

let root;
let game;

//
// Utility: reset DOM + create fresh game instance
//
function setupGame() {
  clearDOM();
  root = svgRoot();
  attachToBody(root);
  game = Game.create(root); // You will implement create()
  return { root, game };
}

//
// ---------------------------------------------------------------------------
//  SHIP BEHAVIOR
// ---------------------------------------------------------------------------
//
describe("Vectoroids — Ship Behavior", () => {
  beforeEach(() => setupGame());

  it("Given a new game, Then the ship starts centered and facing up", () => {
    // TODO: implement once ship is defined
    // const ship = $("#ship");
    // const t = parseTransform(ship.getAttribute("transform"));
    // expect(t.translate.x).toBeCloseTo(100);
    // expect(t.translate.y).toBeCloseTo(100);
    // expect(t.rotate).toBeCloseTo(0);
  });

  it("When the player rotates left, Then the ship rotates counterclockwise", () => {
    // TODO: simulate input + assert rotation
  });

  it("When the player thrusts, Then the ship accelerates in its facing direction", () => {
    // TODO: simulate thrust + assert velocity change
  });
});

//
// ---------------------------------------------------------------------------
//  BULLET BEHAVIOR
// ---------------------------------------------------------------------------
//
describe("Vectoroids — Bullet Behavior", () => {
  beforeEach(() => setupGame());

  it("When the player fires, Then a bullet appears at the ship's nose", () => {
    // TODO: simulate fire + assert bullet position
  });

  it("Then bullets travel straight and despawn after lifetime expires", () => {
    // TODO: advance time + assert removal
  });
});

//
// ---------------------------------------------------------------------------
//  ASTEROID BEHAVIOR
// ---------------------------------------------------------------------------
//
describe("Vectoroids — Asteroid Behavior", () => {
  beforeEach(() => setupGame());

  it("Given a new game, Then asteroids spawn at random edges", () => {
    // TODO: assert asteroid positions are on edges
  });

  it("Then asteroids drift with constant velocity", () => {
    // TODO: advance time + assert movement
  });

  it("Then large asteroids split into smaller ones when destroyed", () => {
    // TODO: simulate bullet hit + assert splitting
  });
});

//
// ---------------------------------------------------------------------------
//  COLLISION BEHAVIOR
// ---------------------------------------------------------------------------
//
describe("Vectoroids — Collision Behavior", () => {
  beforeEach(() => setupGame());

  it("When a bullet hits an asteroid, Then the asteroid is destroyed", () => {
    // TODO: place bullet + asteroid, advance time, assert removal
  });

  it("When the ship hits an asteroid, Then the ship loses a life", () => {
    // TODO: simulate collision + assert life decrement
  });
});

//
// ---------------------------------------------------------------------------
//  GAME STATE
// ---------------------------------------------------------------------------
//
describe("Vectoroids — Game State", () => {
  beforeEach(() => setupGame());

  it("Given a new game, Then score starts at zero", () => {
    // TODO: assert score === 0
  });

  it("When an asteroid is destroyed, Then score increases", () => {
    // TODO: simulate destruction + assert score increment
  });

  it("When all asteroids are cleared, Then a new wave begins", () => {
    // TODO: simulate clearing + assert new wave spawn
  });
});
