// ---------------------------------------------------------------------------
// Keyboard Input Handler for Vectoroids
// Maintains a simple, stable input state object:
// {
//   left:   boolean,
//   right:  boolean,
//   thrust: boolean,
//   fire:   boolean
// }
// ---------------------------------------------------------------------------

// Internal state reference (assigned by game.js)
let inputState = null;

// Key mapping
const KEY_LEFT   = ["ArrowLeft", "a", "A"];
const KEY_RIGHT  = ["ArrowRight", "d", "D"];
const KEY_THRUST = ["ArrowUp", "w", "W"];
const KEY_FIRE   = [" ", "Space", "Spacebar"];

// ---------------------------------------------------------------------------
// 1. INITIALIZE INPUT SYSTEM
// Called once from game.js (readInput)
// ---------------------------------------------------------------------------

function initIfNeeded(state) {
  if (inputState) return; // already initialized

  inputState = state;

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);
}

// ---------------------------------------------------------------------------
// 2. PUBLIC API: READ INPUT
// Called every frame by gameLoop()
// ---------------------------------------------------------------------------

export function readInput(state) {
  initIfNeeded(state);
}

// ---------------------------------------------------------------------------
// 3. KEY DOWN HANDLER
// ---------------------------------------------------------------------------

function handleKeyDown(e) {
  if (!inputState) return;

  if (KEY_LEFT.includes(e.key))   inputState.left = true;
  if (KEY_RIGHT.includes(e.key))  inputState.right = true;
  if (KEY_THRUST.includes(e.key)) inputState.thrust = true;
  if (KEY_FIRE.includes(e.key))   inputState.fire = true;
}

// ---------------------------------------------------------------------------
// 4. KEY UP HANDLER
// ---------------------------------------------------------------------------

function handleKeyUp(e) {
  if (!inputState) return;

  if (KEY_LEFT.includes(e.key))   inputState.left = false;
  if (KEY_RIGHT.includes(e.key))  inputState.right = false;
  if (KEY_THRUST.includes(e.key)) inputState.thrust = false;
  if (KEY_FIRE.includes(e.key))   inputState.fire = false;
}
