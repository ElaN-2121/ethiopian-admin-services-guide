# WayPoint ET API & Data Contract

Consolidated from `docs/contract-v1.md` with all v2 additions (created in Run 01). Models and routes here are the single source of truth for every run.

## Conventions

- **Success response:** `{ "data": ... }`
- **Error response:** `{ "error": { "code": "ERROR_CODE", "message": "Human readable message" } }`
- **Pagination:** Lists accept `?page` and `?limit`.
- **Authentication:** `Authorization: Bearer <JWT>` with payload `{ sub, role, plan }`.
- **Roles:** `user`, `handler`, `admin`.
- **Plans:** `basic`, `premium`.
- **Demo data:** Invented Premium data carries `isDemo: true` and displays a Demo badge.
- **Unverified Basic records:** Records with `verified: false` remain visible and display a Draft/Unverified chip (see `docs/NEEDS.md`).
- **Sensitive fields:** Never return `passwordHash` or filesystem storage paths from the API.
- **Timestamps:** All Mongoose models enable `{ timestamps: true }` (`createdAt`, `updatedAt`).

## Data models

| Model | Fields | Key indexes / constraints |
| --- | --- | --- |
| User | `name`, `email` (unique), `passwordHash`, `role` (`user`, `handler`, `admin`), `plan` (`basic`, `premium`), `language`, `isDemo`, `phone`, `savedServices` `[ref Service]` | unique `{ email: 1 }`; `passwordHash` stripped in JSON/object transforms |
| Service | `slug` (unique), `nameEn`, `nameAm`, `category`, `status` (`active`, `coming_soon`), `summaryEn`, `summaryAm`, `requiredDocuments [{ nameEn, nameAm, note }]`, `fees [{ label, amountEtb, note }]`, `processingTime`, `steps [{ order, textEn, textAm }]`, `office` (ref `Office`), `source { title, url }`, `lastVerified`, `verified` | unique `{ slug: 1 }`, `{ status: 1, category: 1 }`, text index on `nameEn`, `nameAm`, `summaryEn`, `summaryAm`, `category` |
| Office | `nameEn`, `nameAm`, `address`, `city`, `subcity`, `location { lat, lng }`, `hoursNote` | nullable optional fields matching `seed/services/*.json` |
| PremiumInfo | `service` (ref `Service`), `office` (ref `Office`), `windowNumber`, `floor`, `note`, `bookingSystemUrl` (optional), `isDemo` | `{ service: 1 }`, `{ office: 1 }` |
| ServiceRequest | `user` (ref `User`), `name`, `description`, `officeKnown`, `status` (`pending`, `added`, `deferred`, `rejected`), `adminNote`, `decidedBy` (ref `User`), `decidedAt` | `{ user: 1 }`, `{ status: 1 }` |
| Rating | `user` (ref `User`), `service` (ref `Service`), `clarity` (1–5), `time` (1–5), `cost` (1–5), `comment`, `status` (`visible`, `hidden`) | unique `{ user: 1, service: 1 }` (one rating per user per service), `{ service: 1, status: 1 }`, `{ user: 1 }` |
| HandlerApplication | `user` (ref `User`), `fullName`, `phone`, `bio`, `servicesOffered` `[ref Service]`, `feeEtb`, `documents [{ type: experience \| workplaces \| education \| fayda, storedName, originalName, mime, size }]`, `status` (`submitted`, `under_review`, `approved`, `rejected`, `suspended`), `reviewReason`, `reviewedBy` (ref `User`), `reviewerType` (`human`, `ai`), `reviewedAt`, `isDemo` | `{ user: 1 }`, `{ status: 1 }` |
| HandlerRequest | `user` (ref `User`), `service` (ref `Service`), `note`, `status` (`submitted`, `assigned`, `in_progress`, `completed`, `cancelled`), `assignedHandler` (ref `User`), `timeline [{ status, note, at }]`, `payment { amountEtb, simulated, status }`, `isDemo` | `{ user: 1 }`, `{ assignedHandler: 1 }`, `{ status: 1 }` |
| Booking | `user` (ref `User`), `service` (ref `Service`), `office` (ref `Office`), `requestedDate`, `note`, `mode` (`link_out`, `request_record`), `status` (`requested`, `confirmed`, `cancelled`), `isDemo` | `{ user: 1 }`, `{ service: 1 }`, `{ status: 1 }` |
| Feedback | `user` (optional ref `User`), `type` (`error_report`, `suggestion`), `message`, `status` | `{ status: 1 }`, `{ type: 1 }` |

## API routes

| Route | Who | Module |
| --- | --- | --- |
| `GET /api/health` | public | core (`routes/index.js`) |
| `POST /api/auth/register`, `POST /api/auth/login` | public | `auth` |
| `GET /api/auth/me` | logged in | `auth` |
| `PATCH /api/auth/me` (update `name`, `phone`, `language`) | logged in | `auth` |
| `POST /api/auth/change-password` (current and new password) | logged in | `auth` |
| `POST /api/plans/upgrade` (simulated payment) | logged in | `plans` |
| `GET /api/me/saved`, `POST /api/me/saved`, `DELETE /api/me/saved/:slug` | logged in | `me` |
| `GET /api/me/summary` (counts and recent items for account home) | logged in | `me` |
| `GET /api/services` (filters: `q`, `category`, `status`) | public | `catalog` |
| `GET /api/services/:slug` (Basic fields only) | public | `catalog` |
| `GET /api/offices/:id` (Basic fields only) | public | `offices` |
| `GET /api/services/:slug/ratings` (visible ratings and averages) | public | `community` |
| `POST /api/ratings` | logged in | `community` |
| `POST /api/service-requests`, `GET /api/service-requests/mine` | logged in | `community` |
| `POST /api/feedback` | public | `community` |
| `GET /api/premium/services/:slug` (window number, floor, booking info) | premium | `premium` |
| `POST /api/premium/bookings`, `GET /api/premium/bookings` (own) | premium | `premium` |
| `POST /api/premium/handler-requests`, `GET /api/premium/handler-requests`, `GET /api/premium/handler-requests/:id` (own) | premium | `handlerRequests` |
| `POST /api/handler-applications` (multipart), `GET /api/handler-applications/mine` | logged in | `handlers` |
| `GET /api/handler/assignments`, `PATCH /api/handler/assignments/:id` (`in_progress` or `completed`) | handler | `handlers` |
| `GET /api/admin/stats` (KPI counts and requests per weekday) | admin | `admin` |
| `/api/admin/services` (`GET`, `POST`), `/api/admin/services/:id` (`PUT`, `DELETE`) | admin | `admin` |
| `/api/admin/offices`, `/api/admin/premium-info/:serviceId` | admin | `admin` |
| `GET /api/admin/service-requests`, `PATCH /api/admin/service-requests/:id` (decision and note) | admin | `admin` |
| `GET /api/admin/ratings`, `PATCH /api/admin/ratings/:id` (`visible` or `hidden`) | admin | `admin` |
| `GET /api/admin/handler-applications`, `GET /api/admin/handler-applications/:id`, `GET /api/admin/handler-applications/:id/documents/:docId`, `PATCH /api/admin/handler-applications/:id` (`approve`, `reject`, `suspend`, with reason) | admin | `admin` |
| `GET /api/admin/handlers` (approved) | admin | `admin` |
| `GET /api/admin/handler-requests`, `PATCH /api/admin/handler-requests/:id/assign`, `PATCH /api/admin/handler-requests/:id/status` | admin | `admin` |
| `GET /api/admin/feedback` | admin | `admin` |

## v2 additions (merged above)

| Addition | Detail |
| --- | --- |
| `User` model | adds `phone` and `savedServices` (refs to `Service`) |
| `PATCH /api/auth/me` | update `name`, `phone`, `language` (logged in) |
| `POST /api/auth/change-password` | current and new password (logged in) |
| `GET`, `POST /api/me/saved` and `DELETE /api/me/saved/:slug` | saved services (logged in) |
| `GET /api/me/summary` | counts and recent items for the account home (logged in) |
| `GET /api/admin/stats` | KPI counts and requests per weekday (admin) |

## Upload rules

- **Allowed types:** PDF (`application/pdf`, `.pdf`), JPG (`image/jpeg`, `.jpg`/`.jpeg`), PNG (`image/png`, `.png`).
- **Max size:** 5 MB per file.
- **Max count:** 4 files total.
- **Multipart field names:** `experience`, `workplaces`, `education`, `fayda` (max 1 file per field).
- **Storage path:** `backend/storage/handler-docs/` (gitignored, never served statically).
- **Downloads:** only through `GET /api/admin/handler-applications/:id/documents/:docId` (admin only).

## Frontend routes

Matched to `design/WayPoint_ET_full_site_mockup.html`:

- **Public:** `/`, `/services`, `/service/:slug`, `/plans`, `/help`
- **Auth:** `/login`, `/register`
- **User:** `/account`, `/profile`, `/request`, `/requests`, `/confirmed`
- **Handler:** `/handler/apply`, `/handler`, `/handler/case`
- **Admin:** `/admin`, `/admin/service`, `/admin/applications`, `/admin/requests`, `/admin/moderation`
- **Fallback:** `*` (404)
