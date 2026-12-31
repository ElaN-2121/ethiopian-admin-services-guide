# Rules for AI agents working in this repository

This file applies to every agent run (Antigravity or any other). Read it first.

## Project
WayPoint ET is a bilingual guide to five Ethiopian government services with Basic and Premium (demo) plans, community features, case handler applications and an admin area. Stack: MongoDB, Express (Node 20, ES modules), React 18 with Vite (JavaScript), React Router, react-i18next, lucide-react, plain CSS. Tests: Jest with Supertest, Vitest with React Testing Library.

## Read before you write
1. `docs/PART0.md` (shared context) and the run prompt you were given.
2. `docs/contract.md` (or `docs/contract-v1.md` until Run 01 creates it) for data models and routes.
3. `design/WayPoint_ET_full_site_mockup.html` and `design/screenshots/` for the UI.
4. Earlier reports in `docs/reports/` and the code you depend on.

## Never
- Run git commands (no add, commit, push, pull, branch, merge, rebase). The human member does git.
- Edit files outside the paths your run owns. Put requests for other areas in `docs/NEEDS.md`.
- Invent official facts: fees, documents, steps, offices, statistics or people. Basic content comes only from `seed/services/*.json`.
- Use emoji, unicode symbols or icon fonts as icons. Use `lucide-react` only.
- Commit or print secrets, passwords, tokens or `.env` files. Never store handler uploads in the repository.
- Return password hashes or file storage paths from the API.

## Always
- Recreate the mockup faithfully: white page background, navy and sand palette, Fraunces, Inter and Noto Sans Ethiopic, the animations, the copy. All motion respects `prefers-reduced-motion`.
- Mark Premium data with `isDemo: true` and a visible Demo badge. A Basic record with `verified: false` shows a Draft chip.
- Validate input with zod on the server and in forms. Errors use `{error:{code,message}}`.
- Enforce Basic, Premium, handler and admin access on the server, not only in the UI.
- Keep `npm test` passing in backend and frontend, and add tests for what you build.
- Write simple readable code. Students must be able to explain it.
- Check accessibility: landmarks, labels, visible focus, keyboard use, contrast.
- Finish with `docs/reports/run-NN.md`: what was built, routes and pages, how to run and test, requirements covered, gaps and assumptions.
