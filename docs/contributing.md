# Contributing

VectorRen is an open invitation to build small, sharp, joyful SVG games.  
This project is intentionally simple, intentionally transparent, and intentionally fun.  
Contributions are welcome — as long as they follow the philosophy that makes VectorRen work.

This document explains how to contribute without breaking the spirit of the project.

---

# 1. Start Small

VectorRen is built on small, self‑contained games.  
If your idea requires:

- a framework  
- a build step  
- a shared engine  
- or a dependency tree  

…it probably doesn’t belong here.

Start with something tiny.  
If it sparks joy, grow it.

---

# 2. Read the Core Docs First

Before contributing, read:

- Philosophy  
- Principles  
- SVG Guidelines  
- GameTemplate  
- NamingConventions  
- BehaviorSpecs  
- Patterns  

These documents define the project’s identity.  
If your contribution aligns with them, you’re on the right track.

---

# 3. Behavior First, Code Second

Every contribution begins with behavior, not code.

Write the behavior in Given / When / Then form:

```
Given an initial state  
When something happens  
Then the outcome should be clear
```

If you can’t express the behavior clearly, the feature isn’t ready.

---

# 4. Tests Encode Behavior

After writing the behavior, encode it in a test.  
Tests should:

- read like a story  
- avoid implementation details  
- be deterministic  
- be assistant‑friendly  

Tests are documentation.  
Write them for humans.

---

# 5. Keep Games Self‑Contained

Each game lives in its own folder and shares no code with others.

Do not create:

- shared engines  
- shared utilities  
- shared physics  
- shared rendering code  

VectorRen shares ideas, not code.

---

# 6. Keep Code Explainable

Contributions should be:

- readable in one sitting  
- predictable  
- free of clever abstractions  
- easy to debug in DevTools  
- easy for Coding Assistants to understand  

If a future contributor would struggle to understand your code, simplify it.

---

# 7. SVG Is the Renderer

All rendering must use SVG.  
No Canvas.  
No WebGL.  
No hybrid layers.

Use:

- groups for structure  
- transforms for motion  
- CSS for style  
- defs + use for instancing  

SVG is the engine.  
Treat it with respect.

---

# 8. No Build Step, No Dependencies

VectorRen runs in a browser tab.  
That’s the whole point.

Avoid:

- bundlers  
- compilers  
- preprocessors  
- dependency forests  

If your contribution requires a build step, rethink it.

---

# 9. Keep the DOM Shallow

SVG scenes should be:

- shallow  
- semantic  
- easy to inspect  
- easy to debug  

If someone can’t understand the scene graph in DevTools, simplify it.

---

# 10. Use Consistent Naming

Follow the naming conventions:

- nouns for state  
- verbs for behavior  
- lower camel case for JS  
- kebab case for files  
- semantic IDs and classes in SVG  

Consistency helps both humans and assistants.

---

# 11. Work With Assistants, Not Against Them

Coding Assistants are collaborators.  
To help them help you:

- write clear behavior specs  
- use consistent naming  
- avoid synonyms for the same concept  
- avoid clever abstractions  
- keep files small and focused  

Assistants thrive on clarity.  
So does VectorRen.

---

# 12. Submit Clean Pull Requests

A good PR:

- includes behavior specs  
- includes tests  
- includes documentation  
- includes readable code  
- does not include unrelated changes  
- does not introduce dependencies  
- does not break the philosophy  

Small, intentional PRs are easier to review and easier to merge.

---

# 13. Respect the Aesthetic

VectorRen games should feel like vector games:

- crisp lines  
- geometric shapes  
- neon glows  
- minimalism  
- wireframe vibes  

Avoid raster textures, faux‑3D hacks, or anything that breaks the aesthetic.

---

# 14. Follow the Fun

VectorRen is a renaissance — a return to joyful building.

If your contribution feels heavy, complicated, or joyless, stop and rethink it.  
If it sparks joy, you’re on the right path.

---

# Final Note

Contributing to VectorRen isn’t about adding features.  
It’s about adding clarity, craft, and delight.

Build small.  
Build sharp.  
Build with intention.  
And above all — have fun.
