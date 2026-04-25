//
// VectorRen SVG Parsing Helpers
// Pure functions. No DOM dependencies. Fully testable.
//

// --- Numeric parsing --------------------------------------------------------

export function parseNumber(value) {
  if (value == null) return 0;
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

export function parsePoint(str) {
  if (!str) return { x: 0, y: 0 };

  const parts = str
    .trim()
    .split(/[\s,]+/)
    .map(Number);

  return {
    x: Number.isFinite(parts[0]) ? parts[0] : 0,
    y: Number.isFinite(parts[1]) ? parts[1] : 0
  };
}

// --- Attribute helpers ------------------------------------------------------

export function getNumberAttr(el, name) {
  return parseNumber(el.getAttribute(name));
}

export function getPointAttr(el, name) {
  return parsePoint(el.getAttribute(name));
}

// --- Transform parsing ------------------------------------------------------

// Example transform strings:
//   "translate(10 20)"
//   "rotate(45)"
//   "scale(2)"
//   "translate(5,10) rotate(30) scale(1.5)"

export function parseTransform(str) {
  if (!str || typeof str !== "string") {
    return { translate: { x: 0, y: 0 }, rotate: 0, scale: 1 };
  }

  const result = {
    translate: { x: 0, y: 0 },
    rotate: 0,
    scale: 1
  };

  const translateMatch = str.match(/translate\(([^)]+)\)/);
  if (translateMatch) {
    const [x, y] = translateMatch[1]
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    result.translate.x = Number.isFinite(x) ? x : 0;
    result.translate.y = Number.isFinite(y) ? y : 0;
  }

  const rotateMatch = str.match(/rotate\(([^)]+)\)/);
  if (rotateMatch) {
    const angle = Number(rotateMatch[1]);
    result.rotate = Number.isFinite(angle) ? angle : 0;
  }

  const scaleMatch = str.match(/scale\(([^)]+)\)/);
  if (scaleMatch) {
    const s = Number(scaleMatch[1]);
    result.scale = Number.isFinite(s) ? s : 1;
  }

  return result;
}

// --- Utility: build transform strings --------------------------------------

export function toTransform({ translate, rotate, scale }) {
  const parts = [];

  if (translate) {
    parts.push(`translate(${translate.x} ${translate.y})`);
  }

  if (rotate != null) {
    parts.push(`rotate(${rotate})`);
  }

  if (scale != null) {
    parts.push(`scale(${scale})`);
  }

  return parts.join(" ");
}
