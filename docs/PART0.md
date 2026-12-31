# Part 0: Shared context (paste into every Antigravity run)

## Product
WayPoint ET (formal name: Ethiopian Administrative Services Guide System) is a bilingual (English and Amharic) web app that tells citizens which documents, fees, steps and offices apply to five services: passport, birth certificate, citizenship, change of name and business registration. Other services appear as Coming soon. Plans: Basic (free) and Premium (payment simulated). Registered users can request a service, rate a process (never named officials) and send feedback. Anyone logged in can apply as a case handler (ጉዳይ አስፈጻሚ, optional UI label 'Sherpa') with four documents; an admin reviews. Premium data (window numbers, handlers, booking slots) is demo data with `isDemo: true` and a visible Demo badge. Basic content is real and sourced; a record with `verified: false` shows a Draft chip. Never invent official fees, documents, steps, offices or statistics.

## Stack
MongoDB with Mongoose, Express on Node 20 (ES modules), React 18 with Vite (JavaScript), React Router, react-i18next (en, am), lucide-react, plain CSS (global CSS with variables, no Tailwind, no UI kit). Tests: Jest with Supertest and an in-memory MongoDB; Vitest with React Testing Library.

## The UI is already designed: recreate it
`design/WayPoint_ET_full_site_mockup.html` is the visual source of truth (screenshots in `design/screenshots/`). Open it in a browser and read its CSS and script. Rebuild every screen in React so it looks and moves the same: layout, spacing, colours, fonts, copy, states and animations.

- **Colours:** page background pure white `#FFFFFF`; navy `#0F1E3F`, navy 2 `#2A4580`, sand `#CFAA7F`, gold `#8A6A3F`, ink `#1B2740`, muted `#56627A`, line `#E3DCCF`, ok `#1F7A4D` on `#DFF3E8`, warning `#9A5B00` on `#FFF1D6`. Cards are white with a 1px line border, radius 16px and a soft navy shadow.
- **Fonts:** Fraunces for headings, Inter for text, Noto Sans Ethiopic for Amharic.
- **Brand pieces:** the pin-and-diamond logo, the glowing Ethiopia outline (reuse the path in the mockup), and the divider made of small gold diamonds with a slow light sweep. No diagonal candy-cane stripes.
- **Motion:** intro splash that zooms into the pin; glowing map and travelling pin in the hero; staggered card entrance; hover lift with icon tilt; scroll reveal; count-up numbers; animated progress bar; confetti when the checklist is complete; blur-to-clear Premium unlock. All motion stops for `prefers-reduced-motion`.
- **Icons:** use only `lucide-react`. Never use emoji, unicode symbols or icon fonts as icons. Default `size={20}` and `strokeWidth={1.75}` (16 inside chips and buttons, 24 in icon tiles), `aria-hidden` for decoration and an `aria-label` on icon-only buttons. If a name below does not exist in the installed version, pick the closest lucide icon.

| Use | Lucide icon |
|---|---|
| Search bar, menu, language | Search, Menu, Languages |
| Services: passport, certificate, citizenship, name, business, generic | BookUser, FileText, Flag, Tag, Briefcase, LayoutGrid |
| Lock, verified, draft, info | Lock, ShieldCheck, TriangleAlert, Info |
| List ticks, success | Check, X, CircleCheck |
| Password, rating | Eye, EyeOff, Star |
| Place, office, phone, date | MapPin, Building2, Phone, Calendar |
| Upload, print, add, delete | Upload, Printer, Plus, Trash2 |
| Account, login, logout, register | User, LogIn, LogOut, UserPlus |
| Arrows | ArrowRight, ChevronRight |
| Admin | LayoutDashboard, Users, ClipboardList, MessageSquare, Settings |

## Repo layout
```text
/backend/src   app.js server.js config/ middleware/ models/ routes/index.js modules/<name>/{routes,controller,service,test}
/frontend/src  app/ (router, routes) components/ui components/layout components/brand pages/{public,auth,user,handler,admin} features/<name> api/ i18n/ styles/
/seed          services/*.json  demo-premium.json
/design        WayPoint_ET_full_site_mockup.html  screenshots/
/docs          contract.md  NEEDS.md  reports/
```

## Contract
`docs/contract.md` holds the data models and API routes (created in Run 01 from `docs/contract-v1.md`, including the v2 additions). Read it before writing any route or API call.

## Rules for every run
1. Do not run any git command. The member does git.
2. First read `docs/contract.md`, the mockup, earlier reports in `docs/reports/` and the code you depend on. Build on it. Do not rewrite it.
3. Edit only the paths your run owns. A page owner may replace its own placeholder line in `frontend/src/app/routes.jsx` and touch no other line. Anything else goes to `docs/NEEDS.md`.
4. Validate input with zod on the server and in forms. Errors use `{error:{code,message}}`. Never return password hashes or file paths.
5. The UI must match the mockup. Use real loading, empty and error states. Mobile layouts must work at 375 px.
6. Accessibility: landmarks, labels, visible focus, keyboard use, readable contrast.
7. Keep `npm test` passing in both apps and add tests for what you build.
8. Write simple, readable code with short comments where it is not obvious. Students must explain it.
9. Finish with `docs/reports/run-NN.md`: what was built, routes and pages, how to run and test, requirements covered, gaps and assumptions.
