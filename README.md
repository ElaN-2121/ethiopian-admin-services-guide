# WayPoint ET

**Ethiopian Administrative Services Guide System (EASGS)**: a bilingual (English and Amharic) web app that shows citizens the documents, fees, steps and offices for five government services: passport, birth certificate, citizenship, change of name and business registration.

- **Basic plan (free):** browse, search and read sourced guidance, find the office, request a new service, rate a process.
- **Premium plan (demo):** exact office window number, a case handler request, appointment booking. Payment is simulated and Premium data is demo data.
- **Case handlers (ጉዳይ አስፈጻሚ):** people apply with documents, and an administrator reviews every application.

Course project for SECT-4231 Software Project Management, Addis Ababa University (instructor: Yibrah Gebrewahd, MSc.).

## Team

| Member | Name | Role |
|---|---|---|
| M1 | Elnathan | Project Manager |
| M2 | Hanna | Initiation and Stakeholder Analyst |
| M3 | Abebaye | Scope, Requirements and Methodology Lead |
| M4 | Beimnet | Schedule and Monitoring Lead |
| M5 | Hermela | Cost and Closure Lead |
| M6 | Misgana | Risk, Quality and Execution Lead |

## Repository layout

```text
backend/    Express and MongoDB API
frontend/   React and Vite app
design/     approved UI mockup and screenshots (source of truth for the UI)
seed/       draft service content and demo data
docs/       shared context, contract, workflow, run reports
.github/    pull request template and CI
```

## Prerequisites

- **Node.js 20** (see `.nvmrc`) and **npm 10+**
- **Docker** and **Docker Compose** (for local MongoDB), or a local MongoDB instance

## Local setup

1. **Start MongoDB with Docker Compose** (from the repository root):

   ```bash
   docker compose up -d
   ```

   MongoDB runs on `mongodb://127.0.0.1:27017/waypoint_et`. To stop it later:

   ```bash
   docker compose down
   ```

2. **Configure environment variables:**

   Copy each example file to `.env` and fill in your local values (never commit `.env`):

   - `backend/.env.example` -> `backend/.env` (set a strong random `JWT_SECRET`, e.g., at least 32 characters)
   - `frontend/.env.example` -> `frontend/.env`

   PowerShell example:

   ```powershell
   Copy-Item backend/.env.example backend/.env
   Copy-Item frontend/.env.example frontend/.env
   ```

   Bash / macOS / Linux example:

   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```

3. **Install dependencies:**

   ```bash
   npm install
   npm --prefix backend install
   npm --prefix frontend install
   ```

## Running the apps

In two terminals (with MongoDB running):

```bash
# Terminal 1: Backend API (http://localhost:5000, health check: GET /api/health)
npm --prefix backend run dev

# Terminal 2: Frontend dev server (http://localhost:5173)
npm --prefix frontend run dev
```

## Testing, building, and linting

```bash
# Backend tests (Jest + Supertest + in-memory MongoDB)
npm --prefix backend test

# Frontend tests (Vitest + React Testing Library)
npm --prefix frontend test

# Frontend production build
npm --prefix frontend run build

# Lint and formatting checks (from repository root)
npm run lint
npm run format:check
```

## Stack

MongoDB, Express (Node 20), React 18 with Vite, React Router, react-i18next, lucide-react, plain CSS.

## Data notes

Basic service content comes from public official sources and is marked Draft until a team member confirms it with the office. Premium data (window numbers, handlers, booking slots) is invented demo data and is labelled Demo.

## License

Course project. All rights reserved by the team until a license is added.