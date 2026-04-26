# Vectoroids SVG Layout

Vectoroids uses SVG as its full rendering engine.  
This document describes the structure, grouping, coordinate system, and reusable shapes that define the game’s visual layout.

The goal is to keep the SVG shallow, readable, debuggable, and unmistakably vector‑arcade in style.

---

# 1. Layout Goals

The SVG layout for Vectoroids is designed to be:

- **shallow** — minimal nesting  
- **stable** — DOM nodes persist across frames  
- **transform‑driven** — motion expressed through `transform` attributes  
- **inspectable** — every entity visible in DevTools  
- **reusable** — shapes defined once in `<defs>` and instantiated with `<use>`  
- **clean** — no inline chaos, no attribute soup  

The SVG is not just a renderer — it is the scene graph.

---

# 2. Root Structure

The root SVG defines the world space and contains a single group for all entities.

```html
<svg id="game" viewBox="-100 -100 200 200">
  <defs>
    <!-- reusable shapes here -->
  </defs>

  <g id="world">
    <!-- ship, asteroids, bullets -->
  </g>
</svg>
```

### Key points:

- The **viewBox** defines a centered coordinate system:  
  `(-100, -100)` to `(100, 100)`  
- The world is a **single group** (`<g id="world">`)  
- All entities live inside this group  
- No HTML overlays, no canvas layers  

---

# 3. Coordinate System

Vectoroids uses a **center‑origin** coordinate system:

- `(0, 0)` is the center of the world  
- Positive X → right  
- Positive Y → down (SVG default)  
- World bounds are typically `[-100, 100]` in both axes  

This keeps math simple and makes wrapping intuitive.

---

# 4. Reusable Shapes (`<defs>`)

All static geometry is defined once inside `<defs>` and reused with `<use>`.

## 4.1 Ship Shape

A simple wireframe triangle:

```html
<symbol id="ship-shape" viewBox="-5 -5 10 10">
  <polygon points="0,-5 4,4 -4,4" class="ship" />
</symbol>
```

## 4.2 Asteroid Shapes

Asteroids are defined as rough polygons.  
You may define multiple variants:

```html
<symbol id="asteroid-large">
  <polygon points="-8,-5 -3,-9 5,-8 9,-2 7,6 0,9 -7,6 -9,0" class="asteroid" />
</symbol>

<symbol id="asteroid-medium">
  <polygon points="-5,-3 -1,-6 4,-4 6,0 3,5 -2,6 -6,2" class="asteroid" />
</symbol>

<symbol id="asteroid-small">
  <polygon points="-3,-2 1,-3 3,0 1,3 -2,2" class="asteroid" />
</symbol>
```

## 4.3 Bullet Shape

```html
<symbol id="bullet-shape">
  <circle r="0.8" class="bullet" />
</symbol>
```

---

# 5. Entity Groups

Each entity (ship, asteroid, bullet) is represented as a `<g>` with a transform.

## 5.1 Ship

```html
<g id="ship" transform="translate(0,0) rotate(0)">
  <use href="#ship-shape" />
</g>
```

## 5.2 Asteroid

```html
<g class="asteroid-entity" transform="translate(x,y) rotate(angle)">
  <use href="#asteroid-large" />
</g>
```

## 5.3 Bullet

```html
<g class="bullet-entity" transform="translate(x,y)">
  <use href="#bullet-shape" />
</g>
```

### Notes:

- Entities **never** change their internal geometry  
- Only the **transform** attribute updates  
- DOM nodes persist for the lifetime of the entity  

---

# 6. Styling (CSS)

Vectoroids uses CSS classes for visual style:

- `.ship`  
- `.asteroid`  
- `.bullet`  
- `.glow` (optional filter class)  

Example (escaped):

```css
.ship {
  fill: none;
  stroke: #0ff;
  stroke-width: 0.8;
}

.asteroid {
  fill: none;
  stroke: #fff;
  stroke-width: 0.6;
}

.bullet {
  fill: #f44;
}
```

CSS keeps the SVG clean and readable.

---

# 7. Filters (Optional)

Neon‑style glow can be added via a reusable filter:

```html
<filter id="glow">
  <feGaussianBlur stdDeviation="1.5" result="blur" />
  <feMerge>
    <feMergeNode in="blur" />
    <feMergeNode in="SourceGraphic" />
  </feMerge>
</filter>
```

Entities can opt‑in:

```html
<use href="#ship-shape" class="ship glow" />
```

Use filters sparingly — they’re expensive.

---

# 8. DOM Stability

A core VectorRen rule:

**DOM nodes are created once and never replaced.**

This means:

- No removing/re‑adding `<g>` elements every frame  
- No regenerating shapes  
- No attribute churn beyond `transform`  

Stable DOM = predictable performance + easy debugging.

---

# 9. Debugging in DevTools

Vectoroids is designed to be inspectable:

- Expand `<g id="world">` to see all entities  
- Click an asteroid to see its transform  
- Toggle CSS classes live  
- Modify transforms to test behavior  

If you can’t debug the game by clicking around in DevTools, the layout is too complex.

---

# 10. Optional Visual Enhancements

These are allowed **only if they preserve clarity**:

- subtle glow filters  
- animated thrust flame (small polygon or line)  
- starfield background (static `<circle>