//
// VectorRen DOM Helpers
// Deterministic, zero-dependency utilities for DOM + event testing.
// Pure functions where possible. No framework assumptions.
//

// --- Query helpers ----------------------------------------------------------

export function $(selector, root = document) {
  return root.querySelector(selector);
}

export function $all(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

// --- Element creation -------------------------------------------------------

export function el(tag, attrs = {}) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, value);
  }
  return node;
}

export function svgEl(tag, attrs = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, value);
  }
  return node;
}

// --- Event simulation -------------------------------------------------------

export function fireEvent(target, type, options = {}) {
  const event = new Event(type, {
    bubbles: true,
    cancelable: true,
    ...options
  });
  target.dispatchEvent(event);
  return event;
}

export function fireKey(target, key, options = {}) {
  const event = new KeyboardEvent("keydown", {
    key,
    bubbles: true,
    cancelable: true,
    ...options
  });
  target.dispatchEvent(event);
  return event;
}

export function fireClick(target, options = {}) {
  const event = new MouseEvent("click", {
    bubbles: true,
    cancelable: true,
    ...options
  });
  target.dispatchEvent(event);
  return event;
}

export function firePointer(target, type, options = {}) {
  const event = new PointerEvent(type, {
    bubbles: true,
    cancelable: true,
    ...options
  });
  target.dispatchEvent(event);
  return event;
}

// --- DOM cleanup ------------------------------------------------------------

export function clearDOM() {
  document.body.innerHTML = "";
}

export function attachToBody(node) {
  document.body.appendChild(node);
  return node;
}

// --- Deterministic RAF mock -------------------------------------------------

export function mockRAF() {
  let callbacks = [];
  let time = 0;

  const raf = cb => {
    callbacks.push(cb);
    return callbacks.length - 1;
  };

  const step = (ms = 16) => {
    time += ms;
    const pending = callbacks.slice();
    callbacks = [];
    pending.forEach(cb => cb(time));
  };

  const reset = () => {
    callbacks = [];
    time = 0;
  };

  return { raf, step, reset };
}
