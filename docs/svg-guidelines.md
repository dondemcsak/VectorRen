# SVG Guidelines

SVG isn’t just the rendering layer for VectorRen — it’s the medium, the aesthetic, the engine, and the philosophy.  
These guidelines exist to keep every game readable, performant, and unmistakably vector‑driven.  
They’re not dogma, but they are expectations. Follow them and your game will feel like it belongs here.

---

## 1. SVG Is the Scene Graph

Every visible element in a VectorRen game lives in the SVG DOM.  
No canvas overlays.  
No hidden layers.  
No “just this one thing in HTML.”

If it’s part of the world, it’s an SVG node.

This keeps the game:

- inspectable  
- debuggable  
- teachable  
- honest  

The DOM *is* the engine.

---

## 2. Use `<g>` for Structure, Not Decoration

Groups define hierarchy, not style.

Use `<g>` to:

- group logical entities (ship, asteroid, bullet)  
- apply transforms cleanly  
- isolate coordinate systems  
- keep the scene graph readable  

Don’t use `<g>` as a dumping ground.  
If you can’t explain why a group exists, it shouldn’t.

---

## 3. Use `<defs>` and `<use>` for Repetition

SVG gives you instancing for free. Use it.

Asteroids, stars, particles, UI elements — anything repeated should be defined once and reused with `<use>`.

Benefits:

- smaller DOM  
- faster rendering  
- consistent visuals  
- easier debugging  

If you’re copying and pasting shapes, stop and rethink.

---

## 4. Transforms Over Coordinates

Move things with transforms, not by rewriting `x` and `y` attributes.

Transforms:

- are faster  
- are cleaner  
- keep the DOM stable  
- make animations smoother  
- make math easier  

A stable DOM is easier for both humans and Coding Assistants to reason about.

---

## 5. Filters Are Allowed — Carefully

Glow, blur, drop shadows, and neon effects are part of the VectorRen aesthetic.  
But filters are expensive.

Use them for:

- player ship glow  
- thrust effects  
- explosions  
- UI highlights  

Avoid:

- stacking multiple filters  
- animating filter parameters every frame  
- applying filters to large groups  

Filters should add drama, not drag.

---

## 6. Keep the Coordinate System Simple

Every game should define a clear, consistent coordinate system.

Guidelines:

- choose center‑origin or top‑left — document it  
- world units should be meaningful  
- avoid deeply nested transforms  
- keep geometry easy to reason about  

If someone can’t understand your world geometry in five minutes, simplify it.

---

## 7. Style With CSS When Possible

Inline attributes are fine for static shapes, but CSS keeps things clean.

Use CSS for:

- colors  
- strokes  
- fills  
- transitions  
- reusable classes  

Inline attributes are for:

- dynamic values  
- transforms  
- per‑frame updates  

CSS keeps the SVG readable.  
Readable SVG keeps the project teachable.

---

## 8. Animate With Transforms, Not Attributes

Animating attributes like `cx`, `cy`, `points`, or `d` is expensive and noisy.

Prefer:

- `transform="translate(...)"`  
- `transform="rotate(...)"`  
- `transform="scale(...)"`  

The DOM stays stable.  
The math stays clean.  
The performance stays high.

---

## 9. Keep the DOM Shallow

SVG allows infinite nesting. Don’t use it.

A deep DOM:

- hurts performance  
- complicates transforms  
- makes debugging painful  
- confuses Coding Assistants  

A shallow DOM:

- is faster  
- is clearer  
- is easier to reason about  

Aim for clarity, not cleverness.

---

## 10. Debugging Is a First‑Class Feature

One of SVG’s superpowers is that you can open DevTools and see the entire world laid out in the DOM.

Lean into that.

Make sure:

- elements have meaningful IDs or classes  
- transforms are readable  
- the scene graph reflects the game world  
- nothing is hidden behind magic  

If someone can’t debug your game by clicking around in DevTools, it’s too complex.

---

## 11. Behavior Should Be Testable With Given / When / Then

SVG is the view.  
Behavior is the logic.

Use Given / When / Then to define:

- how objects move  
- how collisions behave  
- how state changes  
- how rendering updates  

Example (escaped):

```
Given an asteroid at position (0, 0)  
When the game updates by one tick  
Then its transform should reflect its velocity
```

This keeps the logic explainable, testable, and assistant‑friendly.

---

## 12. SVG Should Feel Like SVG

VectorRen games should look and feel like vector games — not raster games pretending to be vectors.

Lean into:

- crisp lines  
- geometric shapes  
- neon glows  
- wireframe aesthetics  
- minimalism  

Avoid:

- textures  
- sprites  
- raster images  
- faux‑3D hacks  

If it doesn’t feel like a vector game, it doesn’t belong here.

---

## Final Note

SVG is powerful, expressive, and honest.  
It rewards clarity and punishes chaos.  
It’s the perfect medium for a project built on simplicity, transparency, and joy.

Follow these guidelines and your game will not only run well — it will *feel* like VectorRen.
