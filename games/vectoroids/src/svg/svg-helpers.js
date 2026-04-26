// ---------------------------------------------------------------------------
// SVG Helpers for Vectoroids
// Ensures stable DOM groups and applies transforms cleanly.
// ---------------------------------------------------------------------------

// Injected reference to the world group.
// Set by initHelpers() — called from render.js initRenderer().
let worldGroup = null;

// ---------------------------------------------------------------------------
// 1. INITIALIZATION
// Called once by initRenderer() with the actual world <g> element.
// Enables both browser use and test harness injection.
// ---------------------------------------------------------------------------

export function initHelpers(worldGroupEl) {
  worldGroup = worldGroupEl;
}

// ---------------------------------------------------------------------------
// 2. ENSURE ENTITY GROUP
// Returns an existing <g> scoped to worldGroup, or creates one if missing.
// Scoped lookup avoids collisions across multiple SVG trees in tests.
// ---------------------------------------------------------------------------

export function ensureEntityGroup(id, className) {
  let group = worldGroup.querySelector(`#${id}`);

  if (!group) {
    group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("id", id);
    group.setAttribute("class", className);
    worldGroup.appendChild(group);
  }

  return group;
}

// ---------------------------------------------------------------------------
// 3. APPLY TRANSFORM
// Applies translate + rotate in a clean, predictable format.
// ---------------------------------------------------------------------------

export function updateEntityTransform(group, position, rotation = 0) {
  const { x, y } = position;
  group.setAttribute(
    "transform",
    `translate(${x}, ${y}) rotate(${rotation})`
  );
}

// ---------------------------------------------------------------------------
// 4. REMOVE STALE GROUPS
// Removes <g> elements with the given class whose id is not in activeIds.
// Called each frame after rendering to keep the DOM in sync with state.
// ---------------------------------------------------------------------------

export function removeStaleGroups(className, activeIds) {
  const groups = worldGroup.querySelectorAll(`.${className}`);
  for (const group of groups) {
    if (!activeIds.has(group.id)) {
      worldGroup.removeChild(group);
    }
  }
}
