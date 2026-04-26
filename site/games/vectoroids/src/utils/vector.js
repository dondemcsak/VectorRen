// ---------------------------------------------------------------------------
// Vector Utilities
// Small, predictable helpers for 2D vector math.
// ---------------------------------------------------------------------------

// Create a new vector
export function vec(x = 0, y = 0) {
  return { x, y };
}

// Add b into a (mutates a)
export function add(a, b) {
  a.x += b.x;
  a.y += b.y;
  return a;
}

// Subtract b from a (mutates a)
export function sub(a, b) {
  a.x -= b.x;
  a.y -= b.y;
  return a;
}

// Multiply vector by scalar (mutates a)
export function scale(a, s) {
  a.x *= s;
  a.y *= s;
  return a;
}

// Return squared magnitude
export function magSq(a) {
  return a.x * a.x + a.y * a.y;
}

// Return magnitude
export function mag(a) {
  return Math.sqrt(magSq(a));
}

// Normalize vector (mutates a)
export function normalize(a) {
  const m = mag(a);
  if (m > 0) {
    a.x /= m;
    a.y /= m;
  }
  return a;
}

// Return a copy
export function clone(a) {
  return { x: a.x, y: a.y };
}
