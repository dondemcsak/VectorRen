# Glossary

This glossary defines the core terms, concepts, and vocabulary used throughout VectorRen.  
It exists to keep communication clear, contributions consistent, and Coding Assistants aligned with the project’s philosophy.

Shared vocabulary creates shared understanding — and that’s how VectorRen stays joyful, sharp, and explainable.

---

# A

**Assistant‑Friendly**  
A design or naming choice that helps Coding Assistants generate correct, predictable code.  
Clear behavior specs, consistent naming, and small files all contribute to this.

**Atomic Behavior**  
A behavior specification that describes one thing and only one thing.  
If a spec tries to describe multiple outcomes, split it.

---

# B

**Behavior**  
The intended outcome of a rule, action, or interaction in the game.  
Behavior is described in plain language and encoded in tests.

**Behavior Specification**  
A Given / When / Then description of how something should work.  
This is the source of truth for implementation.

**Behavior‑Driven Architecture**  
An architectural approach where behavior specs shape the code, not the other way around.

---

# C

**Clarity**  
The primary design value of VectorRen.  
If something is hard to explain, it’s wrong.

**Coding Assistant**  
An AI collaborator that helps generate scaffolding, variations, and refinements.  
Assistants follow behavior specs; they do not invent behavior.

**Collision Radius**  
A simple geometric value used to determine whether two entities overlap.

**Cooldown**  
A timer that prevents an action from being repeated until a delay has passed.

---

# D

**Delta Time (dt)**  
The amount of simulated time that passes between updates.  
Used to make movement deterministic.

**Deterministic**  
A behavior that produces the same result every time under the same conditions.

**DOM (Document Object Model)**  
The browser’s representation of the SVG scene.  
In VectorRen, the DOM *is* the scene graph.

---

# E

**Entity**  
A game object represented by state and an SVG group.  
Examples: ship, asteroid, bullet.  
Entities contain data only — no methods, no DOM references.

**Explainable Code**  
Code that can be understood in one sitting without reverse‑engineering.

---

# F

**Factory Function**  
A function that creates a new entity with initial state.  
Named `createX`.

**Frame**  
One iteration of the game loop: update → render → schedule next frame.

---

# G

**Game Loop**  
The repeating cycle that updates state and renders the world.

**Given / When / Then**  
The structure used for all behavior specifications:  
- Given an initial state  
- When an action occurs  
- Then the outcome should be clear  

---

# I

**Input State**  
A snapshot of which controls are active during an update.  
Input is processed by logic, not rendering.

---

# L

**Logic Layer**  
The part of the game that updates state based on time, input, and rules.  
Independent of rendering.

---

# M

**Minimalism**  
A design value emphasizing small, focused, readable code and scenes.

**Movement Pattern**  
A reusable conceptual rule describing how entities move.

---

# N

**Naming Convention**  
A consistent pattern for naming variables, functions, files, and SVG elements.  
VectorRen uses nouns for state, verbs for behavior, and kebab case for files.

---

# O

**Origin**  
The coordinate reference point of the SVG world.  
Games may choose center‑origin or top‑left, but must document it.

---

# P

**Pattern**  
A reusable conceptual behavior or architectural idea.  
Patterns are shared knowledge, not shared code.

**Plain Language**  
Natural, human‑readable descriptions used in behavior specs and tests.

---

# R

**Rendering Layer**  
The part of the game that applies transforms and classes to SVG nodes.  
Reflects state; does not contain logic.

**RNG (Random Number Generation)**  
Used sparingly and always bounded to keep behavior testable.

---

# S

**Scene Graph**  
The structure of SVG groups representing the game world.

**Self‑Contained Game**  
A game that includes all its own logic, assets, and tests without shared code.

**Specification‑Driven Development (SDD)**  
The VectorRen workflow:  
Behavior → Tests → Code → Refinement.

**State**  
The data describing the world at a given moment.

**SVG (Scalable Vector Graphics)**  
The rendering medium for all VectorRen games.  
The DOM is the engine.

---

# T

**Test**  
A deterministic encoding of a behavior specification.  
Tests read like documentation.

**Transform**  
An SVG operation (translate, rotate, scale) used to move entities.  
Preferred over modifying attributes.

---

# U

**Update Step**  
The part of the loop where state changes based on time and input.

---

# W

**World Bounds**  
The conceptual edges of the game world.  
Entities wrap when crossing them.

**Wrapping**  
A movement rule where entities exiting one side of the world reappear on the opposite side.

---

# Final Note

The glossary is a living document.  
If a term becomes important to the project, add it.  
If a term becomes confusing, refine it.

Shared vocabulary keeps VectorRen consistent, explainable, and assistant‑friendly.
