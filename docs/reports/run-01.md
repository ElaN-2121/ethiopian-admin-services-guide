# Run 01 Report: Foundation (M1)

Branch: `chore/run-01-foundation`

## What was built

### 1. Root configuration & CI
- Updated `README.md` (preserving existing overview, team, and data notes) with Node.js 20, `docker-compose` MongoDB, `.env` setup, run, test, build, and lint instructions.
- Added `docker-compose.yml` for MongoDB (`mongo:7`, port `27017`, persistent volume).
- Added `.nvmrc` (`20`), `.env.example`, root `package.json`, `eslint.config.js`, `.prettierrc.json`, and `.prettierignore`.
- Added `.github/workflows/ci.yml` to run backend tests, frontend build + tests, ESLint, and Prettier check on pull requests and pushes to `develop`/`main` using Node.js 20.
- Kept existing `.gitignore` intact (already ignores `.env`, `node_modules/`, `dist/`, `backend/storage/`).

### 2. Documentation
- Created `docs/contract.md` consolidating `docs/contract-v1.md` with all v2 additions, timestamps, `Rating` unique `{ user: 1, service: 1 }` rule, upload rules, and exact mockup frontend routes.
- Appended unresolved questions and minor doc discrepancies to `docs/NEEDS.md` without overwriting existing content (Rating multiplicity was omitted because Run 08 specifies one rating per user per service).

### 3. Backend (`backend/`)
- Express 4 + Mongoose on ES modules (`"type": "module"`), Node 20 compatible.
- Separated `backend/src/app.js` (Express app creation, zero `listen()`) from `backend/src/server.js` (MongoDB connection, listen, graceful shutdown).
- Added Zod-validated config in `backend/src/config/env.js` and Mongoose helpers in `backend/src/config/db.js`.
- Added security middleware: `helmet`, `cors`, `express-mongo-sanitize`, and `express-rate-limit` on `/api/auth`.
- Added `GET /api/health` returning `{ data: { status, service, db, timestamp } }`.
- Added central error handling (`AppError`, `notFound`, `errorHandler`) formatting all errors as `{ error: { code, message } }`.
- Created all 10 Mongoose models in `backend/src/models/` with `{ timestamps: true }` and indexes:
  - `User` (includes v2 `phone` and `savedServices`; unique `email`; strips `passwordHash` in `toJSON`/`toObject`)
  - `Office`
  - `Service` (unique `slug`, `{ status: 1, category: 1 }`, text index across `nameEn`, `nameAm`, `summaryEn`, `summaryAm`, `category`)
  - `PremiumInfo` (`{ service: 1 }`, `{ office: 1 }`)
  - `ServiceRequest` (`{ user: 1 }`, `{ status: 1 }`)
  - `Rating` (`clarity`/`time`/`cost` 1–5 bounds, **unique `{ user: 1, service: 1 }`**, `{ service: 1, status: 1 }`, `{ user: 1 }`)
  - `HandlerApplication` (`documents[].type` enum `experience`, `workplaces`, `education`, `fayda`; `{ user: 1 }`, `{ status: 1 }`)
  - `HandlerRequest` (`{ user: 1 }`, `{ assignedHandler: 1 }`, `{ status: 1 }`)
  - `Booking` (`{ user: 1 }`, `{ service: 1 }`, `{ status: 1 }`)
  - `Feedback` (`{ status: 1 }`, `{ type: 1 }`)
- Created all required middleware in `backend/src/middleware/`:
  - `requireAuth` (verifies `Authorization: Bearer <JWT>`, sets `req.user = { sub, role, plan }`)
  - `requireRole(...allowedRoles)`
  - `requirePremium` (`req.user.plan === 'premium'`)
  - `uploadHandlerDocs` (Multer `.fields(...)` with `experience`, `workplaces`, `education`, `fayda`, max 1 per field / 4 files total, PDF/JPG/PNG only by MIME + extension, max 5 MB per file, stores in `backend/storage/handler-docs/` with random filenames; never served statically)
  - `validate` (Zod wrapper for `body`, `query`, `params`)
  - `errorHandler` / `notFound`
- Created 10 empty module routers and registered all of them in `backend/src/routes/index.js`:
  - `/api/auth` (`auth`)
  - `/api/plans` (`plans`)
  - `/api/me` (`me`)
  - `/api/services` (`catalog`)
  - `/api/offices` (`offices`)
  - `/api/premium/handler-requests` (`handlerRequests`)
  - `/api/premium` (`premium`)
  - `/api/admin` (`admin`)
  - `/api` (`community`, for `/services/:slug/ratings`, `/ratings`, `/service-requests`, `/feedback`)
  - `/api` (`handlers`, for `/handler-applications`, `/handler/assignments`)
- Created `test/.gitkeep` directories under all 10 backend modules.

### 4. Frontend (`frontend/`)
- Vite + React 18 (JavaScript), React Router (`react-router-dom`), `lucide-react`, `react-i18next` (`en`, `am`), `zod`, plain CSS design tokens (`src/styles/tokens.css`, `src/styles/global.css`), and minimal API helper (`src/api/client.js`).
- Fonts loaded in `frontend/index.html`: Fraunces, Inter, and Noto Sans Ethiopic.
- `prefers-reduced-motion` and `:focus-visible` styles included.
- Created `frontend/src/app/routes.jsx` with one placeholder line per required mockup page:
  - Public: `/`, `/services`, `/service/:slug`, `/plans`, `/help`
  - Auth: `/login`, `/register`
  - User: `/account`, `/profile`, `/request`, `/requests`, `/confirmed`
  - Handler: `/handler/apply`, `/handler`, `/handler/case`
  - Admin: `/admin`, `/admin/service`, `/admin/applications`, `/admin/requests`, `/admin/moderation`
  - Fallback: `*` (404)
- Created scaffold directories with `.gitkeep`: `components/{layout,brand}`, `pages/{public,auth,user,handler,admin}`, `features`.

## Routes and pages

See `docs/contract.md` for the full API and frontend route tables. Only `GET /api/health` is active on the backend in Run 01; all 10 module routers are empty placeholders. All 20 frontend routes plus `*` render `PlaceholderPage`.

## How to run and test

```bash
# Start MongoDB
docker compose up -d

# Copy env files (no real secrets committed)
# backend/.env.example -> backend/.env
# frontend/.env.example -> frontend/.env

# Install dependencies
npm install
npm --prefix backend install
npm --prefix frontend install

# Run apps
npm --prefix backend run dev
npm --prefix frontend run dev

# Verify
npm --prefix backend test
npm --prefix frontend test
npm --prefix frontend run build
npm run lint
npm run format:check
```

## Verification results

- `npm --prefix backend test`: **PASS** (3 test suites, 19/19 tests — `guards.test.js`, `models.test.js` including duplicate `Rating` rejection, `health.test.js`).
- `npm --prefix frontend test`: **PASS** (1 test file, 22/22 tests — all 20 mockup routes, 404 fallback, and `en` ↔ `am` toggle).
- `npm --prefix frontend run build`: **PASS** (`dist/` built with Vite).
- `npm run lint`: **PASS** (0 errors, 0 warnings).
- `npm run format:check`: **PASS** after running Prettier on `backend/src/config/env.js`, `backend/src/tests/models.test.js`, and `frontend/src/app/routes.test.jsx`. *(Tests were executed prior to that formatting-only pass.)*

## Requirements covered

- Root config (`README.md`, `docker-compose.yml`, `.env.example`, `.nvmrc`, ESLint, Prettier, GitHub Actions workflow).
- Backend Express app separated from `server.js`, env config, MongoDB connection, `GET /api/health`, central error handler, security middleware (`helmet`, `cors`, rate limit on `/api/auth`, `express-mongo-sanitize`).
- All 10 Mongoose models from `docs/contract-v1.md` + v2 additions, timestamps, indexes, `Service` text index, and unique `Rating` index `{ user: 1, service: 1 }`.
- All required middleware (`requireAuth`, `requireRole`, `requirePremium`, 4-field `uploadHandlerDocs`, Zod `validate`).
- All 10 empty module routers registered in `backend/src/routes/index.js`.
- Frontend Vite + React 18 + React Router + `lucide-react` + `react-i18next` with exact mockup placeholder routes.
- `docs/contract.md`, updated `docs/NEEDS.md`, and `docs/reports/run-01.md`.

## Gaps, warnings, and assumptions

- **GitHub Actions CI has not been run on GitHub yet:** `.github/workflows/ci.yml` is written and mirrors the checks run locally, but cannot be marked green until a PR is pushed and executed on GitHub.
- **Docker Compose was not executed locally:** `docker-compose.yml` was created; backend tests ran against `mongodb-memory-server`.
- **Local Node version:** Local environment uses Node `v22.17.1`, while `.nvmrc` and CI target Node `20`.
- **Dependency deprecation warnings:** `npm install` flagged `multer@1.4.5-lts.2` (1.x deprecation/vulnerability notice — recommend upgrading to Multer 2.x in a follow-up run) and `eslint@9.39.5` (works cleanly with current flat config).
- **Unresolved contract items:** Tracked in `docs/NEEDS.md` (`User.language` enum, `ServiceRequest.officeKnown` type, `PremiumInfo.service` uniqueness, `HandlerRequest.payment.status` and `timeline[].status` enums, `Feedback.status` enum and `service` ref, ID passing for `/handler/case` and `/admin/service`, `requirePremium` for admins, required count of upload fields in Run 12, `navy2` color and `Draft`/`Unverified` wording, default `status`/numeric rules).
- **Preserved files:** Existing docs (`AGENTS.md`, `docs/PART0.md`, `docs/contract-v1.md`, `docs/WORKFLOW.md`), design files, `seed/services/*`, `.github/pull_request_template.md`, and `.gitignore` were preserved.
- **Git commands:** None were executed by the agent.
