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
backend/    Express and MongoDB API (created in Run 01)
frontend/   React and Vite app (created in Run 01)
design/     approved UI mockup and screenshots (source of truth for the UI)
seed/       draft service content and demo data
docs/       shared context, contract, workflow, run reports
.github/    pull request template and CI
```

## Stack

MongoDB, Express (Node 20), React 18 with Vite, React Router, react-i18next, lucide-react, plain CSS.

## Data notes

Basic service content comes from public official sources and is marked Draft until a team member confirms it with the office. Premium data (window numbers, handlers, booking slots) is invented demo data and is labelled Demo.

## License

Course project. All rights reserved by the team until a license is added.