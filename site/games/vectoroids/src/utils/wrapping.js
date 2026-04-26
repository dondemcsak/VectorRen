// ---------------------------------------------------------------------------
// World Wrapping Utility
// Applies classic Asteroids-style screen wrapping.
// ---------------------------------------------------------------------------

// World boundaries (matching your SVG coordinate system)
const MIN = -100;
const MAX = 100;

// ---------------------------------------------------------------------------
// Applies wrapping to any entity with { position: {x,y}, radius }
// ---------------------------------------------------------------------------

export function applyWrapping(entity) {
  const r = entity.radius;

  // Horizontal wrap
  if (entity.position.x < MIN - r) {
    entity.position.x = MAX + r;
  } else if (entity.position.x > MAX + r) {
    entity.position.x = MIN - r;
  }

  // Vertical wrap
  if (entity.position.y < MIN - r) {
    entity.position.y = MAX + r;
  } else if (entity.position.y > MAX + r) {
    entity.position.y = MIN - r;
  }
}
