# Public Release Checklist

This checklist ensures VectorRen is polished, consistent, and ready for public visibility.  
Complete each item before switching the repository from private to public.

---

## 1. Repository Structure

- [ ] Root files are present and correct:
  - README.md  
  - LICENSE  
  - CONTRIBUTING.md  
  - CODE_OF_CONDUCT.md  
  - SECURITY.md  
  - Public_Release_Checklist.md  
- [ ] `.github/` folder contains:
  - [ ] PULL_REQUEST_TEMPLATE.md  
  - [ ] ISSUE_TEMPLATE/bug_report.md  
  - [ ] ISSUE_TEMPLATE/feature_request.md  
  - [ ] ISSUE_TEMPLATE/new_game_proposal.md  

---

## 2. Documentation

- [ ] All core docs exist and are up to date:
  - Philosophy  
  - Principles  
  - SVG Guidelines  
  - GameTemplate  
  - NamingConventions  
  - BehaviorSpecs  
  - Patterns  
- [ ] Docs reference each other consistently  
- [ ] No TODO placeholders remain  
- [ ] All examples use double‑escaped code fences where needed  

---

## 3. Games

- [ ] Each game is self‑contained in its own folder  
- [ ] Each game includes:
  - [ ] Behavior spec  
  - [ ] Tests  
  - [ ] Clear, explainable code  
  - [ ] SVG‑only rendering  
- [ ] No shared engines, utilities, or dependencies  
- [ ] No build steps required  

---

## 4. Testing

- [ ] `test-harness/` runs cleanly:
  ```
  cd test-harness
  npm install
  npm test
  ```
- [ ] Each game’s tests run cleanly:
  ```
  cd games/<name>
  npm install
  npm test
  ```
- [ ] No flaky or non-deterministic tests  
- [ ] Behavior specs match actual behavior  

---

## 5. Site

- [ ] Local dev server runs:
  ```
  cd site
  npm start
  ```
- [ ] No broken links  
- [ ] No console errors  
- [ ] No unused assets  

---

## 6. Code Quality

- [ ] No dead code  
- [ ] No commented‑out blocks  
- [ ] No unused files  
- [ ] No dependencies added  
- [ ] Code is readable in one sitting  
- [ ] Naming is consistent and follows conventions  

---

## 7. Branding & Aesthetic

- [ ] Neon blue/purple gradient wordmark is correct  
- [ ] Footer includes the modern homage to Atari 1979  
- [ ] All screenshots, SVGs, and examples match the VectorRen aesthetic  
- [ ] No raster textures or faux‑3D hacks  

---

## 8. Security & Versioning

- [ ] SECURITY.md updated for public release  
- [ ] Initial version tag created (e.g., `v0.1.0`)  
- [ ] No sensitive data in commit history  
- [ ] No private URLs, tokens, or credentials  

---

## 9. Community Standards

- [ ] CODE_OF_CONDUCT.md is present and correct  
- [ ] CONTRIBUTING.md is complete and polished  
- [ ] Issue templates and PR template are functional  
- [ ] README includes:
  - [ ] Project overview  
  - [ ] How to run the site  
  - [ ] How to run tests  
  - [ ] How to contribute  

---

## 10. Final Review

- [ ] Clone the repo fresh and follow the docs exactly  
- [ ] Confirm everything works on a clean machine  
- [ ] Confirm everything is assistant‑friendly  
- [ ] Confirm the repo sparks joy  

---

When every box is checked, VectorRen is ready for the world.
