# Roadmap

VectorRen is intentionally small, intentionally focused, and intentionally fun.  
This roadmap reflects that. It’s not a corporate timeline or a feature backlog.  
It’s a sequence of evolutions — each one building clarity, capability, and joy.

This document outlines where the project is going, why it matters, and how we’ll get there without losing the simplicity that makes VectorRen work.

---

# Phase 1 — Foundation (Now)

## 1.1 — Core Documentation
- OriginStory.md  
- Philosophy.md  
- Principles.md  
- SVGGuidelines.md  
- NamingConventions.md  
- GameTemplate.md  
- Architecture.md  
- BehaviorSpecs.md  
- Patterns.md  
- Roadmap.md (this file)

**Goal:** Establish the shared mental model.  
**Outcome:** Anyone can understand the project in one sitting.

---

## 1.2 — First Game: Vectoroids
- minimal SVG scene  
- ship movement  
- asteroid spawning  
- collision detection  
- scoring + lives  
- Given / When / Then behavior specs  
- assistant‑friendly architecture  

**Goal:** Prove the template.  
**Outcome:** A complete, readable, inspectable SVG game.

---

# Phase 2 — Tooling & Testing (In Progress)

## 2.1 — Behavior‑Driven Test Suite ✓
- Given / When / Then test harness — **done** (`test-harness/`)  
- deterministic update utilities — **done**  
- helpers for state inspection — **done** (`src/helpers/`, `src/svg/`)  
- DOM‑free logic tests — **done** (Vectoroids `tests/behavior.spec.js`)  

**Goal:** Make behavior the source of truth.  
**Outcome:** Every game is explainable through tests.

---

## 2.2 — Specification‑Driven Development Workflow
- write behavior first  
- encode behavior in tests  
- generate scaffolding with assistants  
- refine manually  

**Goal:** Make Coding Assistants partners, not authors.  
**Outcome:** Predictable, consistent, human‑guided code.

---

# Phase 3 — Additional Games (Mid Term)

Each game:

- stands alone  
- uses SVG as the renderer  
- follows the GameTemplate  
- includes behavior specs  
- has a shallow DOM  
- is readable in one sitting  

Planned games:

## 3.1 — Vectorunner  
A side‑scrolling runner with obstacles, parallax layers, and neon trails.

## 3.2 — VectorRacer  
Top‑down racing with drift physics and checkpoint timing.

## 3.3 — VectorBlaster  
A twin‑stick shooter with particle bursts and enemy waves.

## 3.4 — VectorGrid  
A puzzle game using geometric constraints and snapping mechanics.

**Goal:** Demonstrate breadth without building an engine.  
**Outcome:** A gallery of SVG‑powered micro‑games.

---

# Phase 4 — Shared Knowledge, Not Shared Code (Mid Term)

VectorRen does **not** share engines or runtimes.  
But it *does* share ideas.

## 4.1 — Patterns Library (Documentation Only)
- movement patterns  
- collision patterns  
- spawning patterns  
- input patterns  
- SVG composition patterns  

## 4.2 — Behavior Cookbook
- “Given a ship with thrust…”  
- “Given an asteroid with velocity…”  
- “Given a timer that wraps…”  

**Goal:** Teach patterns without creating dependencies.  
**Outcome:** Contributors learn by example, not inheritance.

---

# Phase 5 — Community & Contribution (Long Term)

## 5.1 — Contributing Guide
- how to propose a game  
- how to write behavior specs  
- how to structure SVG scenes  
- how to collaborate with assistants  

## 5.2 — Showcase Gallery  
A curated list of community‑built VectorRen games.

## 5.3 — Talks, Posts, and Demos
- Human API talk integration  
- “I’m not old, I’m deprecated” keynote moment  
- blog posts on Specification‑Driven Development  
- SVG renaissance demos  

**Goal:** Build a community around clarity and craft.  
**Outcome:** VectorRen becomes a teaching tool as much as a game collection.

---

# Phase 6 — The Renaissance (Long Term)

This phase is intentionally undefined.  
VectorRen is a spark — not a product roadmap.

Possible directions:

- multiplayer experiments  
- physics variations  
- AI‑generated SVG assets  
- procedural vector worlds  
- educational modules  
- interactive documentation  

**Goal:** Keep the project joyful.  
**Outcome:** Follow the fun.

---

# Final Note

VectorRen is not about scale.  
It’s about clarity, craft, and the joy of building.

This roadmap is a guide, not a contract.  
If a phase stops being fun, we change it.  
If a new idea sparks joy, we follow it.

The renaissance is the point.  
Let’s build it one vector at a time.
