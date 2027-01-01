# Requests between runs

Add a line here when your run needs a change in an area it does not own: who should do it, what, and why.

| From run | To run or owner | What is needed | Why | Done |
|---|---|---|---|---|
| Run 01 | Auth / Contract owner | Confirm whether `User.language` should enforce `enum: ['en', 'am']` | `contract-v1.md` does not list an enum; `PART0.md` uses `(en, am)`. Kept as `String` with default `'en'` in Run 01. | No |
| Run 01 | Community / Contract owner | Confirm `ServiceRequest.officeKnown` type (`Boolean` vs. `String`) | `contract-v1.md` does not specify the type. Kept as `Schema.Types.Mixed` in Run 01. | No |
| Run 01 | Premium / Admin owner | Confirm whether `PremiumInfo.service` should be `unique: true` (1:1 per service) or allow one record per service+office pair | `/api/admin/premium-info/:serviceId` implies 1:1, but `contract-v1.md` does not mark `service` unique. Indexed without `unique` in Run 01. | No |
| Run 01 | HandlerRequests / Admin owner | Confirm allowed enum values for `HandlerRequest.payment.status` and `timeline[].status` | Not listed in `contract-v1.md`. Kept as `String` in Run 01. | No |
| Run 01 | Community / Admin owner | Confirm allowed enum values for `Feedback.status` and whether `Feedback` needs a `service` ref | `contract-v1.md` omits `Feedback.status` enum and has no `service` ref, though the mockup mentions reporting an error on a page/service. | No |
| Run 01 | Handlers / Admin frontend owners | Decide how IDs are passed to `/handler/case` and `/admin/service` (e.g. query string `?id=`) | Mockup routes have no `:id` param; Run 01 preserves exact mockup paths. | No |
| Run 01 | Auth / Admin owner | Confirm whether `role === 'admin'` should bypass `requirePremium` | Run 01 enforces strict `req.user.plan === 'premium'` until confirmed. | No |
| Run 01 | Handlers owner (Run 12) | Confirm whether all 4 upload fields (`experience`, `workplaces`, `education`, `fayda`) are required on submission | Upload middleware allows up to 4 named fields (1 per field); required-count checks belong in the handlers module. | No |
| Run 01 | Design / Frontend owner | Reconcile `navy2` (`#2A4580` in `PART0.md` vs. `#1C2F58` in mockup `:root`) and unverified chip label (`Draft` vs. `Unverified` in `seed/services/README.md`) | Existing docs differ slightly. | No |
| Run 01 | All backend module owners | Confirm default initial `status` values and numeric validation rules (`feeEtb`, `payment.amountEtb`) per module | `contract-v1.md` does not explicitly specify defaults or min values outside `Rating` (1–5). | No |
