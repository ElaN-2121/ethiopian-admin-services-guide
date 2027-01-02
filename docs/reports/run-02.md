# Run 02 Report: Design system, layout shell, routes, i18n (M2)

## What was built

### 1. Design tokens, base styles & fonts (Stage 1)
- `frontend/src/styles/tokens.css`: Full token scale matching `design/WayPoint_ET_full_site_mockup.html` (`--bg: #ffffff`, `--navy: #0f1e3f`, `--navy2: #1c2f58`, `--sand: #cfaa7f`, `--gold: #8a6a3f`, `--ink: #1b2740`, `--muted: #56627a`, `--line: #e3dccf`, `--ok: #1f7a4d` on `#dff3e8`, `--warn: #9a5b00` on `#fff1d6`, `--demo: #1c2f58` on `#e4e9f5`, `--danger: #b3261e`, category accents, Fraunces/Inter/Noto Sans Ethiopic typography, radii, shadows, layout widths, motion timings, z-index layers). Preserves Run 01 variable names.
- `frontend/src/styles/base.css`: Reset, pure white page background, typography defaults, `:focus-visible` (`#e0a12e`), `.skip-link`, `.sr-only`, `.wrap`, `.wp-note`, `.reveal`, `.pg-enter`, `.stagger-item`, shared mockup `@keyframes`, print styles, and global `prefers-reduced-motion: reduce` guard.
- `frontend/src/styles/global.css`: Imports `./base.css` so `frontend/src/main.jsx` picks up the full base stylesheet without editing files outside Run 02's scope.
- `frontend/index.html`: Added `<meta name="theme-color" content="#0F1E3F" />` and extended Google Fonts links with Fraunces italic, Inter 700, and Noto Sans Ethiopic 500/700 weights.

### 2. UI primitives (Stage 2 — `frontend/src/components/ui/`)
All icons come exclusively from `lucide-react` (`strokeWidth={1.75}`); zero emoji or unicode symbols are used as icons.
- `ui.css`: Shared primitive styles consuming `tokens.css` variables.
- `Button.jsx`: `primary`, `ghost`, `ghost-light`, `gold` (optional `glow`), `danger`, `size="sm"`, `fullWidth`, icon slots, and React Router `to` / anchor `href` support.
- `Chip.jsx`: `plain`, `ok`, `warn`, `demo`, `glass` with optional icon slot.
- `Card.jsx`: `forwardRef` white bordered card (`16px` radius, soft navy shadow) with optional `interactive`, `dashed`, `accent` (`id`, `civil`, `biz`, `navy`, `sand`), and `as`.
- `Field.jsx`: Accessible label, required marker, hint, and error message (`role="alert"` + `TriangleAlert`), auto-wiring `id`, `aria-invalid`, and `aria-describedby` (passes `invalid` only to custom components, never raw DOM elements).
- `Input.jsx`, `Textarea.jsx`, `Select.jsx`: `forwardRef` form controls matching mockup borders/focus rings; `Input` supports `startIcon` and `endAdornment`; `Select` uses `lucide-react` `ChevronDown`.
- `Table.jsx`: Responsive horizontally scrollable table supporting declarative `columns`/`rows` or composable children, numeric alignment, sr-only `caption`, and empty state.
- `ProgressBar.jsx`: Animated `role="progressbar"` with `ok`, `navy`, and `sand` tones.
- `Segmented.jsx`: Pill-shaped `role="tablist"` with keyboard arrow/Home/End navigation.
- `Accordion.jsx`: Accessible expandable sections with `ChevronDown`, `aria-expanded`, and `aria-controls`.
- `Toast.jsx` & `ToastContext.jsx`: `info`, `ok`, `warn`, `error` toasts with live regions, auto-dismiss, dismiss button, and `ToastProvider` / `useToast`.
- `Skeleton.jsx`: Shimmer loading placeholders (`line`, `title`, `rect`, `circle`, `card`, multi-line stack).
- `PlaceholderPage.jsx`: Updated to render inside `AppShell` with `Breadcrumb`, `Card`, and a `Draft` `Chip`.
- `index.js`: Barrel export.

### 3. Brand marks & layout shell (Stage 3)
- `frontend/src/components/brand/` (`brand.css`, `PinLogo.jsx`, `Divider.jsx`, `EthiopiaMap.jsx`, `index.js`):
  - `PinLogo`: exact pin-and-diamond SVG from the mockup with `navy` and `sand` variants.
  - `Divider`: repeating gold diamond `tibeb` strip with slow light sweep (no diagonal stripes).
  - `EthiopiaMap`: exact outline path reused from the mockup, unique `useId()` SVG gradient/filter IDs, optional animated route/stops/travelling pin (disabled under `prefers-reduced-motion`).
- `frontend/src/components/layout/` (`layout.css`, `SiteHeader.jsx`, `SiteFooter.jsx`, `Breadcrumb.jsx`, `AppShell.jsx`, `index.js`):
  - `SiteHeader`: sticky top bar with scroll shadow, logo, navy pill nav (`/` exact, `/services` active on `/services` and `/service/*`, `/plans`, `/help`), persistent language toggle (`en` ↔ `am`), signed-out `Log in`/`Create account` links, signed-in avatar dropdown (closes on outside click, Escape, and route change), responsive mobile drawer (`<= 860px`), and bottom `Divider`. Mobile auth links render only when the mobile drawer is open to avoid duplicate accessible links in the DOM.
  - `SiteFooter`: top `Divider`, navy surface, 4-column links matching the mockup, and copyright row.
  - `Breadcrumb`: semantic `<nav aria-label="Breadcrumb">` with `ChevronRight` separators and `aria-current="page"`.
  - `AppShell`: skip link + `SiteHeader` + `<main id="main">` + optional role sidebar (`user`, `handler`, `admin` matching the mockup's exact links, stacked on desktop and horizontally scrollable on mobile) + `SiteFooter`.

### 4. Routes, i18n & motion hooks (Stage 4)
- `frontend/src/app/routes.jsx`: All 20 mockup routes plus `/styleguide` and `*` fallback wired with `PlaceholderPage` (one line per route so page owners can replace only their own line) and `area` props for `user`, `handler`, and `admin` sidebars.
- `frontend/src/i18n/index.js`: Persists chosen language under `localStorage` key `wp_lang` and keeps `document.documentElement.lang` in sync.
- `frontend/src/i18n/en.json` & `am.json`: Expanded with bilingual `nav`, `footer`, `sidebar`, `common` badges, `serviceLabels`, and `routes.styleguide` while preserving all Run 01 keys.
- `frontend/src/app/motion.js`: `prefersReducedMotion()`, `useReveal()`, `useCountUp()` (cubic ease-out matching the mockup), and `staggerStyle()` helper — all safe under `prefers-reduced-motion` and test environments.

### 5. Styleguide & tests (Stage 5)
- `frontend/src/app/StyleguidePage.jsx` & `styleguide.css`: Interactive `/styleguide` page showcasing colour swatches, typography (Fraunces, Inter, Noto Sans Ethiopic), brand marks (`PinLogo`, `Divider`, `EthiopiaMap`), all `Button`/`Chip`/`Card` variants, `Field`/`Input`/`Textarea`/`Select`, `Table` (labelled Demo data), interactive `ProgressBar` checklist, `Segmented` tabs, `Accordion`, `Skeleton`, static & live `Toast` triggers, `useReveal`, `useCountUp` (with replay), `staggerStyle`, and a signed-in `SiteHeader` preview.
- Tests added/updated:
  - `frontend/src/app/routes.test.jsx` (34 tests: all 21 routes + 404 fallback, header nav active states including `/service/passport` -> `Services`, role sidebar active states, `en` ↔ `am` toggle + `localStorage` persistence).
  - `frontend/src/components/ui/ui.test.jsx` (10 tests: `Button`, `Chip`, `Field`+`Input`, `Select`, `Textarea`, `Table`, `ProgressBar`, `Segmented` keyboard navigation, `Accordion`, `Toast`, `Skeleton`).
  - `frontend/src/components/layout/layout.test.jsx` (5 tests: `PinLogo`, `Divider`, `EthiopiaMap` unique SVG IDs, `SiteHeader` signed-out/mobile menu/signed-in avatar Escape+logout, `SiteFooter`, `Breadcrumb`).
  - `frontend/src/app/motion.test.jsx` (2 tests: `useCountUp`, `useReveal`, `staggerStyle` under reduced and normal motion).

## Routes and pages

| Area | Route | Element |
| --- | --- | --- |
| Public | `/`, `/services`, `/service/:slug`, `/plans`, `/help` | `PlaceholderPage` (no sidebar) |
| Styleguide | `/styleguide` | `StyleguidePage` (no sidebar) |
| Auth | `/login`, `/register` | `PlaceholderPage` (no sidebar) |
| User | `/account`, `/profile`, `/request`, `/requests`, `/confirmed` | `PlaceholderPage` (`area="user"`) |
| Handler | `/handler/apply`, `/handler`, `/handler/case` | `PlaceholderPage` (`area="handler"`) |
| Admin | `/admin`, `/admin/service`, `/admin/applications`, `/admin/requests`, `/admin/moderation` | `PlaceholderPage` (`area="admin"`) |
| Fallback | `*` | `PlaceholderPage` (no sidebar) |

## How to run and test

```bash
# Development server (open /styleguide to inspect all primitives)
npm --prefix frontend run dev

# Unit & route tests
npm --prefix frontend test

# Production build
npm --prefix frontend run build
```

*(On Windows PowerShell where script execution policy blocks `npm.ps1`, use `npm.cmd`.)*

## Verification results

- `npm.cmd --prefix frontend test`: **PASS** (4 test files, 51/51 tests — 23.11s).
- `npm.cmd --prefix frontend run build`: **PASS** (`dist/index.html 0.87 kB`, `dist/assets/index-FOE_z2Ue.css 25.26 kB`, `dist/assets/index-DArSObzU.js 314.53 kB`, built in 17.36s).
- Emoji check (`Select-String` across `frontend/src/components/*/*.jsx` and `frontend/src/app/*.jsx`): **PASS** (no emoji or dingbat symbols found).

## Requirements covered

- `styles/tokens.css`, `styles/base.css`, and Fraunces / Inter / Noto Sans Ethiopic loaded in `frontend/index.html`.
- `components/ui`: Button, Chip, Card, Field, Input, Textarea, Select, Table, ProgressBar, Segmented, Accordion, Toast (+ `ToastProvider`/`useToast`), Skeleton; `lucide-react` icons only.
- `components/brand`: PinLogo (navy & sand), Divider (gold diamond sweep, no diagonal stripes), EthiopiaMap (mockup outline path).
- `components/layout`: SiteHeader (sticky, nav pills with accurate active states, persistent language toggle, auth links, signed-in avatar menu, mobile drawer), SiteFooter, Breadcrumb, AppShell (user/handler/admin sidebars matching mockup links).
- `app/routes.jsx`: All 20 mockup routes + `*` fallback + `/styleguide`.
- `i18n`: `en.json`, `am.json`, persistent toggle (`localStorage` key `wp_lang`).
- Motion hooks: `useReveal`, `useCountUp`, `staggerStyle`, all respecting `prefers-reduced-motion`.
- `/styleguide` route showing every primitive.
- Run 02 report written to `docs/reports/run-02.md`.

## Gaps, warnings, and assumptions

- **ESLint / Prettier not executed in sandbox:** Running `npx.cmd eslint frontend/src/components/ui` returned `403 Forbidden` trying to reach the npm registry because the root `eslint` binary was not resolved locally. No changes were made to root configs; please run `npm run lint` and `npm run format:check` locally if root `node_modules` are installed.
- **Scope:** Changes were limited to Run 02's owned paths (`frontend/src/{styles,components,app,i18n}`), plus `frontend/index.html` (explicitly requested in Stage 1) and `docs/reports/run-02.md` (explicitly requested in Stage 5). `frontend/src/main.jsx` and `frontend/src/pages/` were left untouched.
- **Colours:** Followed `design/WayPoint_ET_full_site_mockup.html` where it differs from `PART0.md` (`--navy2: #1c2f58`). Existing discrepancy remains tracked in `docs/NEEDS.md`.
- **Sample data on `/styleguide`:** Table and checklist items use neutral sample labels marked `Demo data` so no official fees, documents, steps, or offices are invented.
- **React Router v7 future flag warnings:** Non-blocking stderr warnings from `react-router-dom@6.28.1` during Vitest runs; all 51 tests pass.
- **Visual browser check:** Not run automatically inside this sandbox; inspect `/styleguide`, `/`, `/services`, `/service/passport`, `/account`, `/handler`, and `/admin` at both desktop and 375px mobile widths in a browser.
- **Git commands:** None were executed by the agent.
