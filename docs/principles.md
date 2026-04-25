# Principles

VectorRen is built on a simple idea: constraints make better art, and better art makes better code.  
These principles aren’t suggestions — they’re the rails that keep the project honest, small, and joyful.  
Break them and the whole thing starts to smell like every other over‑engineered web project.  
Follow them and you get something sharp, readable, and fun.

These are the rules.

---

## 1. Every Game Stands Alone

No shared engine.  
No shared runtime.  
No “common” folder that slowly turns into a framework.

Each game is its own universe with its own rules, its own code, and its own identity.  
If you want to build a racer after building an Asteroids clone, you shouldn’t have to drag the physics from the first one along for the ride.

Isolation keeps things clean.  
Isolation keeps things honest.  
Isolation keeps things fun.

---

## 2. SVG Is the Renderer

Not Canvas.  
Not WebGL.  
Not a hybrid.

SVG is the scene graph, the UI, the renderer, and the aesthetic.  
It’s inspectable, debuggable, declarative, and expressive.

We use:

- `<g>` for grouping  
- `<use>` for instancing  
- `<defs>` for reusable assets  
- filters for glow and drama  
- transforms for motion  
- the DOM for state  

SVG is the engine. Treat it with respect.

---

## 3. No Build Step

If you need a build system to run the game, you’ve already lost.

VectorRen games load in a browser tab. That’s it.  
No bundlers, no compilers, no dependency forests.

If you want types, use JSDoc.  
If you want modules, use ES modules.  
Keep it simple.

The browser is enough.

---

## 4. No Dependencies Unless Absolutely Necessary

“Absolutely necessary” means:

- the game cannot function without it  
- the code becomes unreadable without it  
- or the dependency is tiny, stable, and eternal  

If you’re adding a library because it’s convenient, don’t.  
If you’re adding a library because it’s trendy, definitely don’t.

Simplicity is a feature.

---

## 5. Code Must Be Readable in One Sitting

If someone can’t open DevTools, read the code, and understand the entire game loop in one sitting, it’s too complicated.

Readable code beats clever code.  
Predictable code beats magical code.  
Small code beats everything.

This is a teaching project as much as a gaming project.  
Write like someone will learn from you — because they will.

---

## 6. The Game Loop Is Sacred

Every game has:

- a clear update loop  
- a clear render loop  
- a clear separation of state and view  

No hidden side effects.  
No global chaos.  
No “just put it here for now.”

The loop is the heartbeat.  
Keep it steady.

---

## 7. Constraints Are Not Limitations

SVG has limits. Good.

Limits force creativity.  
Limits force clarity.  
Limits force better decisions.

If you can’t brute‑force your way out of a problem, you have to think.  
VectorRen is built on thinking.

---

## 8. Coding Assistants Are Partners, Not Authors

Copilot can write code fast.  
You still have to decide what the code should *mean*.

VectorRen uses assistants to:

- accelerate boilerplate  
- explore variations  
- generate scaffolding  
- keep momentum high  

But the architecture, the intent, the clarity — that’s human work.  
Assistants amplify craft; they don’t replace it.

---

## 9. Everything Should Be Inspectable

If a player can’t open DevTools and see the entire game world laid out in the DOM, we’ve done something wrong.

Transparency is a feature.  
Debuggability is a feature.  
Teachability is a feature.

SVG gives us all three for free.  
Lean into that.

---

## 10. Fun Comes First

VectorRen is a renaissance — a return to the joy of building.  
If a rule gets in the way of fun, rethink the rule.  
If a feature doesn’t spark joy, cut it.  
If the code feels heavy, simplify it.

This project exists because building things for fun still matters.  
Everything else is secondary.

---

## 11. Specification‑Driven Development (Given / When / Then)

VectorRen uses behavior specifications as a design tool, not a ritual.

We write behavior in plain language first:

```
Given some initial state  
When an action occurs  
Then the outcome should be clear
```

This isn’t ceremony — it’s clarity.

Specification‑Driven Development is the bridge:

- from idea → to behavior  
- from behavior → to tests  
- from tests → to code  
- from code → to explainability  

We use Given / When / Then because it keeps us honest, teachable, and assistant‑friendly.

---

## Final Note

These principles aren’t here to make the project rigid.  
They’re here to keep it honest.

VectorRen is small on purpose.  
Sharp on purpose.  
Joyful on purpose.

Follow the rules and you’ll build something worth sharing.  
Break them and you’ll build something that looks like everything else.

Choose wisely.
