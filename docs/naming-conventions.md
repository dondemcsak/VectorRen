# NamingConventions

Names shape how we think about code, how we explain it, and how Coding Assistants interpret intent.  
VectorRen uses naming conventions that prioritize clarity, consistency, and behavior over cleverness.

If a name makes you smile but confuses a future contributor, it’s the wrong name.  
If a name is boring but instantly understandable, it’s the right name.

These are the rules.

---

# 1. Name Things for What They *Are*, Not What They *Do*

Good names describe identity, not action.

**Good**
- `asteroid`
- `ship`
- `bullet`
- `velocity`
- `rotation`

**Avoid**
- `mover`
- `thing`
- `handler`
- `doUpdate`
- `processStuff`

Behavior belongs in functions.  
Identity belongs in objects.

---

# 2. Use Nouns for State, Verbs for Behavior

This is simple but essential.

- Objects, entities, and state → **nouns**  
- Functions, updates, and actions → **verbs**

**Examples**
- `updatePosition()`
- `spawnAsteroid()`
- `destroyBullet()`
- `rotateShip()`

If you can’t tell whether something is a noun or a verb, rename it.

---

# 3. Prefer Short, Honest Names Over Clever Ones

VectorRen is not a place for pun‑driven variable names.

**Good**
- `ship`
- `asteroids`
- `score`
- `lives`

**Avoid**
- `pewPew`
- `rockyBoi`
- `kaboomer`
- `dangerNoodle`

Clever names age poorly.  
Honest names age well.

---

# 4. Use Consistent Naming Patterns Across Games

Even though each game is isolated, the *mental model* should be consistent.

Recommended patterns:

- `updateX()` for state updates  
- `renderX()` for DOM updates  
- `createX()` for factory functions  
- `destroyX()` for cleanup  
- `handleX()` for input or events  

Consistency helps contributors jump between games without re‑learning vocabulary.

---

# 5. Use Lower Camel Case for JavaScript

Standard JavaScript conventions apply:

- variables → `lowerCamelCase`  
- functions → `lowerCamelCase`  
- constants → `UPPER_SNAKE_CASE`  
- classes (rare) → `PascalCase`  

VectorRen avoids classes unless absolutely necessary.  
Functions and objects are preferred.

---

# 6. Use Kebab Case for File Names

All files should be lowercase and hyphenated:

- `game.js`  
- `game.css`  
- `behavior.spec.js`  
- `asteroid-utils.js`  
- `ship-controls.js`  

Avoid uppercase, spaces, or underscores.

---

# 7. SVG IDs and Classes Should Be Semantic

SVG is the scene graph.  
Names should reflect the world.

**Good**
- `id="ship"`  
- `class="asteroid"`  
- `class="bullet"`  
- `id="world"`  

**Avoid**
- `id="layer1"`  
- `class="group-3"`  
- `id="thing"`  

If someone opens DevTools and can’t understand the scene graph, rename it.

---

# 8. Prefix Private/Internal Helpers

If a helper function is internal to a module, prefix it with an underscore:

- `_wrapPosition()`  
- `_randomAngle()`  
- `_normalizeVector()`  

This signals intent without needing classes or visibility modifiers.

---

# 9. Behavior Specs Should Use Natural Language

Given / When / Then tests should read like a story.

**Good**
```
Given an asteroid with velocity (1, 0)  
When the game updates by 1 second  
Then its x position increases by 1
```

**Avoid**
```
Given asteroid1  
When update()  
Then expect(x).toBe(1)
```

Tests are documentation.  
Write them like documentation.

---

# 10. Names Should Be Assistant‑Friendly

Coding Assistants rely on patterns.  
Consistent naming helps them generate correct code.

Guidelines:

- avoid overloaded names  
- avoid ambiguous names  
- avoid abbreviations unless universal (`dx`, `dy`, `dt`)  
- avoid synonyms for the same concept across files  

If you call it `velocity` in one place, don’t call it `speedVector` somewhere else.

Assistants thrive on consistency.  
So do humans.

---

# 11. Avoid Hungarian Notation and Prefix Noise

No `strName`, `intScore`, `objShip`, or `fnUpdate`.

JavaScript is dynamic.  
SVG is declarative.  
Type prefixes add noise, not clarity.

---

# 12. When in Doubt, Choose the Name That Explains the Behavior

If two names both work, choose the one that explains *why* the thing exists.

**Example**

Instead of:
- `update()`

Prefer:
- `updateGameState()`

Instead of:
- `tick()`

Prefer:
- `updateFrame()`

Names should tell the story.

---

# Final Note

Naming is one of the most human parts of software development.  
It’s where intent, clarity, and craft meet.

VectorRen names should be:

- simple  
- honest  
- consistent  
- behavior‑driven  
- assistant‑friendly  
- readable in one sitting  

If a name helps someone understand the game — keep it.  
If it makes them pause — change it.
