// ---------------------------------------------------------------------------
// SVG Helpers for Vectoroids
// Ensures stable DOM groups and applies transforms cleanly.
// ---------------------------------------------------------------------------

// Cached reference to the world group
let worldGroup = null;

// ---------------------------------------------------------------------------
// 1. INITIALIZATION
// Called automatically when first needed
// ---------------------------------------------------------------------------

function ensureWorldGroup() {
  if (!worldGroup) {
    worldGroup = document.getElementById("world");
    if (!worldGroup) {
      console.error("World <g> element not found in SVG.");
    }
  }
}

// ---------------------------------------------------------------------------
// 2. ENSURE ENTITY GROUP
// Returns an existing <g> or creates one if missing.
// ---------------------------------------------------------------------------

export function ensureEntityGroup(id, className) {
  ensureWorldGroup();

  let group = document.getElementById(id);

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
  ensureWorldGroup();
  const groups = worldGroup.querySelectorAll(`.${className}`);
  for (const group of groups) {
    if (!activeIds.has(group.id)) {
      worldGroup.removeChild(group);
    }
  }
}
