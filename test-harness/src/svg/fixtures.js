//
// VectorRen SVG Fixtures
// Small, deterministic SVG snippets for DOM + behavior tests.
// No dependencies. No side effects.
//

// --- Basic SVG root ---------------------------------------------------------

export function svgRoot({ width = 200, height = 200 } = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  el.setAttribute("width", width);
  el.setAttribute("height", height);
  el.setAttribute("viewBox", `0 0 ${width} ${height}`);
  return el;
}

// --- Simple shapes ----------------------------------------------------------

export function circle({ cx = 0, cy = 0, r = 10, id = "" } = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  if (id) el.id = id;
  el.setAttribute("cx", cx);
  el.setAttribute("cy", cy);
  el.setAttribute("r", r);
  return el;
}

export function rect({ x = 0, y = 0, width = 10, height = 10, id = "" } = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  if (id) el.id = id;
  el.setAttribute("x", x);
  el.setAttribute("y", y);
  el.setAttribute("width", width);
  el.setAttribute("height", height);
  return el;
}

export function group({ id = "", transform = "" } = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", "g");
  if (id) el.id = id;
  if (transform) el.setAttribute("transform", transform);
  return el;
}

// --- Composite fixtures -----------------------------------------------------

// A circle inside an SVG root
export function svgWithCircle(opts = {}) {
  const root = svgRoot();
  root.appendChild(circle(opts));
  return root;
}

// A group containing multiple shapes
export function groupedShapes(shapes = [], { id = "", transform = "" } = {}) {
  const g = group({ id, transform });
  shapes.forEach(s => g.appendChild(s));
  return g;
}

// A simple "asteroid-like" polygon for Vectoroids tests
export function asteroidFixture({
  id = "",
  points = "0,0 10,5 5,15 -5,10 -10,0 -5,-10 5,-15 10,-5"
} = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
  if (id) el.id = id;
  el.setAttribute("points", points);
  return el;
}
