// ---------------------------------------------------------------------------
// Ship Debris Effect
// When the ship is destroyed, its hull breaks into line segments that spread
// outward and fade over DEBRIS_LIFETIME seconds before the ship respawns.
// ---------------------------------------------------------------------------

let nextId = 1;

// Ship shape segments in local coordinates.
// Must match the <path> in index.html #ship-shape: M 5,0 L -4,-4 L -2,0 L -4,4 Z
const SHIP_SEGMENTS = [
  [{ x:  5, y:  0 }, { x: -4, y: -4 }],  // nose → top wing
  [{ x: -4, y: -4 }, { x: -2, y:  0 }],  // top wing → rear notch
  [{ x: -2, y:  0 }, { x: -4, y:  4 }],  // rear notch → bottom wing
  [{ x: -4, y:  4 }, { x:  5, y:  0 }],  // bottom wing → nose
];

export const DEBRIS_LIFETIME = 3.0; // seconds
const SPREAD_SPEED = 20;            // world units per second

// Converts a local-space point to world space given ship position and rotation.
function localToWorld(lx, ly, position, rotationDeg) {
  const rad = (rotationDeg * Math.PI) / 180;
  return {
    x: position.x + lx * Math.cos(rad) - ly * Math.sin(rad),
    y: position.y + lx * Math.sin(rad) + ly * Math.cos(rad),
  };
}

// Returns a velocity vector for the segment midpoint spreading away from centre.
// Each segment translates as a rigid body — endpoints move together.
function spreadVelocity(midX, midY, cx, cy) {
  const dx = midX - cx;
  const dy = midY - cy;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const jitter = (Math.random() - 0.5) * SPREAD_SPEED * 0.6;
  return {
    vx: (dx / len) * SPREAD_SPEED + jitter,
    vy: (dy / len) * SPREAD_SPEED + jitter,
  };
}

// ---------------------------------------------------------------------------
// 1. CREATE — spawns one debris piece per hull segment at ship's position
// ---------------------------------------------------------------------------

export function createDebris(ship) {
  return SHIP_SEGMENTS.map(([a, b]) => {
    const wa = localToWorld(a.x, a.y, ship.position, ship.rotation);
    const wb = localToWorld(b.x, b.y, ship.position, ship.rotation);

    // Single velocity derived from the segment's midpoint — whole segment moves as one
    const midX = (wa.x + wb.x) / 2;
    const midY = (wa.y + wb.y) / 2;
    const { vx, vy } = spreadVelocity(midX, midY, ship.position.x, ship.position.y);

    return {
      id:          nextId++,
      x1: wa.x,   y1: wa.y,
      x2: wb.x,   y2: wb.y,
      vx,          vy,
      lifetime:    DEBRIS_LIFETIME,
      maxLifetime: DEBRIS_LIFETIME,
    };
  });
}

// ---------------------------------------------------------------------------
// 2. UPDATE — translate each segment as a rigid body, count down lifetime
// ---------------------------------------------------------------------------

export function updateDebris(debris, dt) {
  for (const piece of debris) {
    piece.x1 += piece.vx * dt;
    piece.y1 += piece.vy * dt;
    piece.x2 += piece.vx * dt;
    piece.y2 += piece.vy * dt;
    piece.lifetime -= dt;
  }
}

// ---------------------------------------------------------------------------
// 3. EXPIRY CHECK — true once all pieces have faded out
// ---------------------------------------------------------------------------

export function isDebrisExpired(debris) {
  return debris.length > 0 && debris.every(piece => piece.lifetime <= 0);
}
