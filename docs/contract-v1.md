# Contract v1 (plus v2 additions)

Run 01 turns this file into `docs/contract.md`. Models and routes here are the single source for every run.

Responses: `{data}` on success, `{error:{code,message}}` on failure. Lists accept `?page` and `?limit`. Auth: `Authorization: Bearer <JWT>` with payload `{sub, role, plan}`. Roles: `user`, `handler`, `admin`. Plans: `basic`, `premium`.

## Data models

| Model | Fields |
|---|---|
| User | name, email (unique), passwordHash, role, plan, language, isDemo |
| Service | slug (unique), nameEn, nameAm, category, status (active, coming_soon), summaryEn, summaryAm, requiredDocuments [{nameEn, nameAm, note}], fees [{label, amountEtb, note}], processingTime, steps [{order, textEn, textAm}], office (ref), source {title, url}, lastVerified, verified |
| Office | nameEn, nameAm, address, city, subcity, location {lat, lng}, hoursNote |
| PremiumInfo | service (ref), office (ref), windowNumber, floor, note, bookingSystemUrl (optional), isDemo |
| ServiceRequest | user, name, description, officeKnown, status (pending, added, deferred, rejected), adminNote, decidedBy, decidedAt |
| Rating | user, service, clarity, time, cost (1 to 5), comment, status (visible, hidden) |
| HandlerApplication | user, fullName, phone, bio, servicesOffered [service], feeEtb, documents [{type: experience, workplaces, education, fayda; storedName, originalName, mime, size}], status (submitted, under_review, approved, rejected, suspended), reviewReason, reviewedBy, reviewerType (human, ai), reviewedAt, isDemo |
| HandlerRequest | user, service, note, status (submitted, assigned, in_progress, completed, cancelled), assignedHandler (ref User), timeline [{status, note, at}], payment {amountEtb, simulated, status}, isDemo |
| Booking | user, service, office, requestedDate, note, mode (link_out, request_record), status (requested, confirmed, cancelled), isDemo |
| Feedback | user (optional), type (error_report, suggestion), message, status |

## API routes

| Route | Who | Module |
|---|---|---|
| POST /api/auth/register, POST /api/auth/login | public | auth |
| GET /api/auth/me | logged in | auth |
| POST /api/plans/upgrade (simulated payment) | logged in | plans |
| GET /api/services (filters: q, category, status) | public | catalog |
| GET /api/services/:slug (Basic fields only) | public | catalog |
| GET /api/offices/:id (Basic fields only) | public | offices |
| GET /api/services/:slug/ratings (visible ratings and averages) | public | community |
| POST /api/ratings | logged in | community |
| POST /api/service-requests, GET /api/service-requests/mine | logged in | community |
| POST /api/feedback | public | community |
| GET /api/premium/services/:slug (window number, floor, booking info) | premium | premium |
| POST /api/premium/bookings, GET /api/premium/bookings (own) | premium | premium |
| POST /api/premium/handler-requests, GET /api/premium/handler-requests and /:id (own) | premium | handlerRequests |
| POST /api/handler-applications (multipart), GET /api/handler-applications/mine | logged in | handlers |
| GET /api/handler/assignments, PATCH /api/handler/assignments/:id (in_progress or completed) | handler | handlers |
| /api/admin/services (GET, POST), /api/admin/services/:id (PUT, DELETE) | admin | admin |
| /api/admin/offices, /api/admin/premium-info/:serviceId | admin | admin |
| GET /api/admin/service-requests, PATCH /:id (decision and note) | admin | admin |
| GET /api/admin/ratings, PATCH /:id (visible or hidden) | admin | admin |
| GET /api/admin/handler-applications, GET /:id, GET /:id/documents/:docId, PATCH /:id (approve, reject, suspend, with reason) | admin | admin |
| GET /api/admin/handlers (approved) | admin | admin |
| GET /api/admin/handler-requests, PATCH /:id/assign, PATCH /:id/status | admin | admin |
| GET /api/admin/feedback | admin | admin |

## v2 additions

| Addition | Detail |
|---|---|
| User model | add `phone` and `savedServices` (refs to Service) |
| PATCH /api/auth/me | update name, phone, language (logged in) |
| POST /api/auth/change-password | current and new password (logged in) |
| GET, POST /api/me/saved and DELETE /api/me/saved/:slug | saved services (logged in) |
| GET /api/me/summary | counts and recent items for the account home (logged in) |
| GET /api/admin/stats | KPI counts and requests per weekday (admin) |

## Upload rules
PDF, JPG or PNG, up to 5 MB each, at most 4 files, stored in `backend/storage/handler-docs/`, never served statically, downloadable only through the admin route.
