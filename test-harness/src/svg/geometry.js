//
// VectorRen SVG Geometry Helpers
// Pure functions. No state. No DOM. Fully testable.
//

// --- Vector creation --------------------------------------------------------

export function vec(x = 0, y = 0) {
  return { x, y };
}

// --- Basic operations -------------------------------------------------------

export function add(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

export function sub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y };
}

export function scale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

// --- Length + normalization -------------------------------------------------

export function length(v) {
  return Math.sqrt(v.x * v.x + v.y * v.y);
}

export function normalize(v) {
  const len = length(v);
  return len === 0 ? { x: 0, y: 0 } : { x: v.x / len, y: v.y / len };
}

// --- Dot + cross ------------------------------------------------------------

export function dot(a, b) {
  return a.x * b.x + a.y * b.y;
}

export function cross(a, b) {
  return a.x * b.y - a.y * b.x;
}

// --- Angles -----------------------------------------------------------------

export function angleOf(v) {
  return Math.atan2(v.y, v.x);
}

export function fromAngle(radians, magnitude = 1) {
  return {
    x: Math.cos(radians) * magnitude,
    y: Math.sin(radians) * magnitude
  };
}

// Rotate vector by radians
export function rotate(v, radians) {
  const c = Math.cos(radians);
  const s = Math.sin(radians);
  return {
    x: v.x * c - v.y * s,
    y: v.x * s + v.y * c
  };
}

// --- Distance + collision ---------------------------------------------------

export function distance(a, b) {
  return length(sub(a, b));
}

export function distanceSq(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return dx * dx + dy * dy;
}

// Circle-circle collision (simple + fast)
export function circlesIntersect(aPos, aRadius, bPos, bRadius) {
  const r = aRadius + bRadius;
  return distanceSq(aPos, bPos) <= r * r;
}
