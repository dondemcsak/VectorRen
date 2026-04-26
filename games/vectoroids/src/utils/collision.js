// ---------------------------------------------------------------------------
// Collision Utilities
// Circle–circle collision detection for ship, bullets, and asteroids.
// ---------------------------------------------------------------------------

// Returns true if two circular entities overlap
export function checkCollision(a, b) {
  const dx = a.position.x - b.position.x;
  const dy = a.position.y - b.position.y;
  const distSq = dx * dx + dy * dy;

  const r = a.radius + b.radius;
  return distSq <= r * r;
}
