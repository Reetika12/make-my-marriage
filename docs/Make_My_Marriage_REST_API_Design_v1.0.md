# Make My Marriage
## REST API Design and API Contracts

| Document control | Value |
|---|---|
| Version | 1.0 — proposed for approval |
| Baseline | Approved 15-module MVP; approved MongoDB Database Schema Design v1.0 |
| Backend | Node.js, Express.js, TypeScript, Mongoose; modular monolith |
| Frontend | Next.js on Vercel |
| API runtime | Render |
| Database and media | MongoDB Atlas M0 and private Google Cloud Storage |
| Auth and email | Google OAuth, revocable MongoDB sessions; Resend manual batches |
| Companion contract | Make_My_Marriage_OpenAPI_v1.0.json (OpenAPI 3.1.0) |
| Date | 29 December 2026 (IST) |

### 1. Scope and contract principles

API design follows the approved schema, not the abbreviated sample objects in prior chat. In particular the authoritative DB fields are weddings.title, website.isPublished, gallery.guestUploadsEnabled/usedBytes/reservedBytes/storageLimitBytes and livestream.youtubeVideoId. API DTOs may project or rename fields (id from _id; storage.limitBytes from gallery.storageLimitBytes), but do not persist new business fields. description doubles as website welcome message. No changes to the approved 15 business modules. Login is Google-only; no password, password reset, OTP, guest accounts, budget planning, marketplace, event-level RSVP, album system, notifications, paid tools or automated sending. No wedding deletion, switching or multi-wedding planner APIs.

The machine-readable OpenAPI contract defines the requests, success data models, access schemes, status codes, path and query parameters for each operation. This guide defines semantics that request schemas cannot enforce: permissions, atomic invariants, normalization, pagination, external side effects and acceptance tests. These are design artifacts, not implemented API code.

### 2. Base paths and frontend integration

- All paths are relative to /api/v1. Local backend: http://localhost:4000/api/v1. Production: https://<vercel-app-domain>/api/v1 forwarded to Render. Register exact OAuth callback on the browser-visible frontend origin. Same-origin proxy must preserve cookies, Location headers, methods, request body, and status codes; verify this on the actual deployed free plans. If proxy fails, solve deployment/cookie topology before release rather than silently allowing third-party cookies. Backend uses configured trusted canonical origins, not arbitrary forwarded host headers.
- Public frontend page paths: /w/:slug (published site), /i#TOKEN (personal guest invitation), /g#TOKEN (private gallery), /join#TOKEN (one-time organizer join link). Tokens illustrated by placeholders. Frontend extracts high-entropy URL fragment, keeps it only in memory or short-lived tab-local sessionStorage if needed for navigation, and sends it in X-Invitation-Token or X-Gallery-Token header, or JSON for organizer join. Clear temporary join token after redemption, expiry or cancellation. Fragment does not go into the initial HTTP URL. Avoid third-party tracking on capability pages, set Referrer-Policy: no-referrer, avoid storing tokens in browser history/analytics/logs; verify fragment links survive email, WhatsApp and QR scanners. If a link client drops fragments, use a secure tested forwarding approach; do not leak capability into analytics. Direct signed media links temporarily expose object access to whoever holds them; short expirations and no-store protect them, not revocation claims.
- Use singular /wedding: server resolves current membership. All scope and authorization from actor context, never request weddingId. MongoDB uses _id and weddingId; API exposes id as 24-character hexadecimal strings. Do not expose MongoDB version, raw auth IDs, hashes, ciphertext, bucket/key/generation, storage IDs, provider secrets or internal counters. Return allowlisted DTO fields only. Admin is not a global admin.
- Request Content-Type: application/json for bodies. Require Accept JSON (except browser redirects, GCS directly, and empty 204). Unknown fields prohibited; any supplied null only accepted for nullable optional fields. Missing PATCH field = unchanged, explicit null clears nullable fields; PATCH must contain at least one field. No client-set createdAt, updatedAt, role (outside role-change endpoint), weddingId, token metadata or quotas. Strict parse, never use user JSON as Mongo query.
- Use date-only YYYY-MM-DD for weddingDate, dueDate, expenseDate (valid calendar dates, default Asia/Kolkata); startAt/endAt accept RFC3339 timestamps with offset, normalize UTC on output; reject missing offset or invalid calendar. Currency INR, integer paise; no floats. API returns positive amounts and aggregate safe integers.
- Standard success response { "success": true, "data": ... }; list response includes "pagination": { "limit": 25, "nextCursor": null, "hasMore": false }. 204 no body. OAuth start/callback 302 browser redirects, not JSON. No success:true for ordinary error responses. A batch resource can be created successfully but have failed recipients—inspect its status.
- Error shape { "success": false, "error": { "code": "VALIDATION_ERROR", "message": "Invalid request data", "details": [{"field":"name","message":"Required"}] }, "requestId":"req_01" }. details optional. Every response gets X-Request-Id; redact capability, PII and signed URLs. Never return stack traces, Mongo duplicate key internals, provider raw errors or OAuth codes.
- GET safe except technical OAuth state/init and callback; no domain mutations. Use HTTP 201 for new resource, 200 for read/update/idempotent replay, 202 only for unresolved async/external work with an actual persisted pending resource, 204 for successful deletion/logout, 302 for OAuth. Use 404 for unknown/inaccessible objects so cross-tenant identity is not revealed; idempotent photo DELETE returns 204 for absent or other-tenant targets, without changing them. Use 409 for no membership or business invariant conflicts.
- Page size 25 by default, max 100; photos default 24. Public site event cursor defaults 25, max 30. Use opaque tamper-resistant cursor signed and bound to actor/scope, filters and sort order, not raw database filters. Stable sort ties by _id. nextCursor=null iff no more. No total in lists to avoid expensive repeated counts; dashboard and summary provide explicit counts. Invalid cursor/filter returns 400. Concurrent edits can change subsequent page contents: no snapshot pagination guarantee.
- Proposed limits: 100 max primary invitee attendance allowance, 200 linked events per single guest/vendor, 24 manually selected public website photos, text/name limits in OpenAPI. Unlimited wedding events can be created; association limits are operational safeguards, not global event count. Max individual amount 100,000,000,000 paise, configurable with aggregate safe-integer check. JSON body cap 128 KB (413); photos go directly to GCS and have their own size limit. Rate limits are configurable and route-specific, persisted through restarts; use bounded buckets and 429 Retry-After where calculable. Do not interpret illustrative request limits as new business features.

### 3. Authentication, access and session management

Use server-side Google OIDC authorization code flow, state, nonce, PKCE, and exact registered redirect. Exchange the returned code server-to-server; validate ID token signature, issuer, audience, expiry and nonce via established library; upsert user on provider subject (googleSub), not email. Session stores tokenHash, userId, expiresAt, createdAt; issue opaque random token only as Secure, HttpOnly, SameSite=Lax host-only cookie mmm_session (local HTTP development uses isolated dev settings). Set cookie Path=/; never store session in localStorage; absolute validity 7 days. On GET /auth/session return CSRF token derived from session (server-side secret or library synchronizer), not raw session secret. Validate exact Origin and session-bound X-CSRF-Token for every POST/PATCH/PUT/DELETE using session authentication. Invited/public capability mutations use custom header + strict Origin/CORS, not session. Resolve active membership and role freshly, check expiresAt even before TTL cleanup; on logout revoke session and expire cookie. New login rotates the token. No access/refresh token persistence unless required for a later approved Google API integration.

Google OAuth may use a fixed return route that checks GET /auth/session and chooses create/join/dashboard; preserve pending join token in tab during redirect, not URL query or OAuth state plaintext. Callback errors redirect to fixed login route with safe error code, never arbitrary next URL. Transient OAuth state store chosen through the final auth-library integration; no new persistent business collection required. Better Auth was an earlier preference; select an OAuth/session integration that actually maps to the approved users/sessions schema (do not silently add conflicting auth collections). Verify adapter and session semantics before coding.

| Actor | Access |
|---|---|
| Admin (A) | All normal organizer APIs, invitation issuance/email/revocation, role change, removal |
| Manager (M) | Manage wedding, events, tasks, guests, RSVP, email guest invitations, actual expenses, vendors, website, photo gallery and livestream; read roster and dashboard |
| Signed-in user (S) | Session, logout, create wedding if no membership, accept organizer invite if no membership |
| Public (P) | OAuth entry, health liveness, published wedding site |
| Invitation capability (I) | Only matching guest invitation and overall RSVP |
| Gallery capability (G) | Only matching private gallery, listing READY gallery photos, upload if enabled; no deletes or cover upload |

The server derives guest/wedding context from hashed random capability lookup. Use at least 32 random bytes base64url (43 chars no padding), separate token namespaces, cryptographically strong encryption for recoverable share URLs. Organizer invite token raw returned only once, stored hash, valid seven days; invitedEmail optional and not ownership proof. Recipients authenticate with Google but do not have to match invited email; possession of a transferred valid link can grant membership. Admins should share privately. Admin invitation creates MANAGER only; admin promotion occurs through explicit role-change API. At least one admin always remains. All membership mutations need transaction guard on wedding membershipVersion and counters; re-check actor in transaction. If no membership return 409 WEDDING_REQUIRED, if admin-only and manager return 403 FORBIDDEN. All related event, expense, photo and assignee IDs must belong to same wedding and appropriate state.

### 4. HTTP status and application error catalog

| Status | Code examples | Client action |
|---|---|---|
| 400 | INVALID_REQUEST, INVALID_ID, INVALID_CURSOR | Correct malformed JSON, path/query or header |
| 401 | AUTH_REQUIRED, SESSION_EXPIRED | Sign in again |
| 403 | FORBIDDEN, CSRF_INVALID, UPLOADS_DISABLED | Check permissions; refresh session CSRF only when appropriate |
| 404 | NOT_FOUND, LINK_INVALID | Generic inaccessible/absent resource result; for expired/revoked/consumed organizer link do not reveal account data |
| 409 | WEDDING_REQUIRED, ALREADY_IN_WEDDING, LAST_ADMIN_REQUIRED, SLUG_TAKEN, RSVP_CAPACITY_EXCEEDED, NO_INVITED_EVENTS, STORAGE_LIMIT_EXCEEDED, IDEMPOTENCY_CONFLICT, INVALID_RESOURCE_STATE | Correct domain state; no blind retry |
| 410 | UPLOAD_EXPIRED | Start new attempt with new key after cleanup/expiry |
| 413 | PAYLOAD_TOO_LARGE, IMAGE_TOO_LARGE | Reduce request or image |
| 415 | UNSUPPORTED_MEDIA_TYPE | Only JSON for API body, supported image MIME types for uploads |
| 422 | VALIDATION_ERROR, INVALID_IMAGE, INVALID_ASSOCIATION | Fix semantic field errors; cross-wedding association uses generic invalid association |
| 429 | RATE_LIMITED, EMAIL_QUOTA_EXCEEDED | Respect Retry-After / next available provider window |
| 500 | INTERNAL_ERROR | Safe generic error; inspect request ID |
| 502 | PROVIDER_ERROR | Provider known failure; inspect persisted attempt; do not blindly send again |
| 503 | SERVICE_UNAVAILABLE, EMAIL_NOT_CONFIGURED, PHOTO_CLEANUP_PENDING | Show temporary failure; retry only safe operation |

Contract lists applicable baseline responses; gateway/proxy may return non-JSON 502/503 and JSON size middleware 413. Frontend normalizes non-JSON upstream failures to safe network error. On 429 include Retry-After in seconds where known; global storage capacity is not time-window quota so 409 STORAGE_LIMIT_EXCEEDED. No public global quota details. Validation code does not reveal whether related object belongs to another wedding.

## 5. Endpoint catalog

**68 operations** across 45 distinct paths; includes one infrastructure health route. Access codes: A = Admin, M = Admin/Manager, S = signed-in organizer (membership optional), P = public, I = personal invitation capability, G = gallery capability. Schemas are named exactly as in the accompanying OpenAPI JSON. The standard success envelope wraps responses except redirects and 204.

### Infrastructure

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/health` | P | — | 200 Health |

**Operation rules:**

- `GET /health`: Liveness only; no infrastructure secrets or dependency diagnostics.

### Authentication

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/auth/google` | P | — | 302 — |
| GET | `/auth/google/callback` | P | — | 302 — |
| GET | `/auth/session` | S | — | 200 Session |
| POST | `/auth/logout` | S | — | 204 — |

**Operation rules:**

- `GET /auth/google`: Begin Google authorization-code flow with state, nonce and PKCE. Fixed callback and frontend return paths only.
- `GET /auth/google/callback`: Validate state/code or provider denial, verify ID token, upsert by sub, rotate session cookie; redirect to fixed frontend onboarding/dashboard or safe login error. No token in URL.
- `GET /auth/session`: Return current user, nullable live membership and session-bound CSRF token; no raw session value.
- `POST /auth/logout`: Delete/revoke authenticated session and clear cookie; an expired session is already invalid and returns 401.

### Wedding setup & settings

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| POST | `/wedding` | S | WeddingCreate | 201 WeddingCreated |
| GET | `/wedding` | M | — | 200 Wedding |
| PATCH | `/wedding` | M | WeddingPatch | 200 Wedding |

**Operation rules:**

- `POST /wedding`: Create wedding and ADMIN membership atomically; existing membership returns 409.
- `GET /wedding`: Current wedding only.
- `PATCH /wedding`: Edit approved wedding fields; coverPhotoId must point to own READY COVER, or null. Description serves as welcome message.

### Organizers

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/wedding/organizers` | M | — | 200 Organizer[] + pagination |
| PATCH | `/wedding/organizers/{membershipId}` | A | RoleChange | 200 Organizer |
| DELETE | `/wedding/organizers/{membershipId}` | A | — | 204 — |
| POST | `/wedding/organizer-invitations` | A | OrganizerInviteCreate | 201 OrganizerInviteCreated |
| GET | `/wedding/organizer-invitations` | A | — | 200 OrganizerInvite[] + pagination |
| DELETE | `/wedding/organizer-invitations/{invitationId}` | A | — | 204 — |
| POST | `/organizer-invitations/accept` | S | OrganizerInviteAccept | 200 MembershipSummary |
| POST | `/wedding/organizer-invitations/{invitationId}/email` | A | OrganizerInviteEmail | 201 EmailBatch / 200 EmailBatch, 202 EmailBatch |

**Operation rules:**

- `GET /wedding/organizers`: Current roster for task assignment; all managers may read.
- `PATCH /wedding/organizers/{membershipId}`: Promote/demote with transaction guard; last admin cannot be removed/demoted.
- `DELETE /wedding/organizers/{membershipId}`: Remove membership, unassign tasks and revoke outstanding invites from removed admin; preserve user and historical data.
- `POST /wedding/organizer-invitations`: Create one-use manager link; raw join URL returned only at creation, optional email address is delivery-only.
- `GET /wedding/organizer-invitations`: Derived invitation status; no raw token returned.
- `DELETE /wedding/organizer-invitations/{invitationId}`: Revoke a pending link; does not remove membership if already consumed.
- `POST /organizer-invitations/accept`: Validate link, expiry, issuer and existing membership; atomically consume token and create membership. No matching-email requirement.
- `POST /wedding/organizer-invitations/{invitationId}/email`: Admin supplies original token from newly issued link; verify digest, pending status and delivery email. Manual single-recipient batch. Same key replay returns existing batch (200/202).

### Dashboard

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/wedding/dashboard` | M | — | 200 Dashboard |

**Operation rules:**

- `GET /wedding/dashboard`: Aggregate live data scoped to wedding, signed daysUntilWedding; counts use all RSVP records, invited counts only nonempty eventIds. Top five upcoming entries.

### Events

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/wedding/events` | M | — | 200 Event[] + pagination |
| POST | `/wedding/events` | M | EventCreate | 201 Event |
| GET | `/wedding/events/{eventId}` | M | — | 200 Event |
| PATCH | `/wedding/events/{eventId}` | M | EventPatch | 200 Event |
| DELETE | `/wedding/events/{eventId}` | M | — | 204 — |

**Operation rules:**

- `GET /wedding/events`: Current wedding only. Stable sort and bounded cursor; see guide.
- `POST /wedding/events`: Create predefined/custom event; endAt later than startAt.
- `GET /wedding/events/{eventId}`: Current wedding resource.
- `PATCH /wedding/events/{eventId}`: Validate date/time; allow overlaps.
- `DELETE /wedding/events/{eventId}`: Unlink guest/vendor event IDs, task/expense references; clear livestream if associated.

### Tasks

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/wedding/tasks` | M | — | 200 Task[] + pagination |
| POST | `/wedding/tasks` | M | TaskCreate | 201 Task |
| GET | `/wedding/tasks/{taskId}` | M | — | 200 Task |
| PATCH | `/wedding/tasks/{taskId}` | M | TaskPatch | 200 Task |
| DELETE | `/wedding/tasks/{taskId}` | M | — | 204 — |

**Operation rules:**

- `GET /wedding/tasks`: Current wedding only. Stable sort and bounded cursor; see guide.
- `POST /wedding/tasks`: Create task; default TODO and MEDIUM. Same-wedding assignee/event.
- `GET /wedding/tasks/{taskId}`: Current wedding resource.
- `PATCH /wedding/tasks/{taskId}`: Edit task; may reopen. Null clears optional link.
- `DELETE /wedding/tasks/{taskId}`: Delete task only.

### Guests & RSVP

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/wedding/guests` | M | — | 200 Guest[] + pagination |
| POST | `/wedding/guests` | M | GuestCreate | 201 Guest |
| GET | `/wedding/guests/{guestId}` | M | — | 200 Guest |
| PATCH | `/wedding/guests/{guestId}` | M | GuestPatch | 200 Guest |
| DELETE | `/wedding/guests/{guestId}` | M | — | 204 — |
| PUT | `/wedding/guests/{guestId}/rsvp` | M | OrganizerRsvpWrite | 200 Rsvp |
| PUT | `/public/invitation/rsvp` | I | GuestRsvpWrite | 200 Rsvp |

**Operation rules:**

- `GET /wedding/guests`: Current wedding only. Stable sort and bounded cursor; see guide.
- `POST /wedding/guests`: Primary invitee; generate a random invitation; RSVP initially PENDING, default eventIds empty.
- `GET /wedding/guests/{guestId}`: Current wedding resource.
- `PATCH /wedding/guests/{guestId}`: Validate eventIds and allowedCount; cannot reduce below confirmed attendance. RSVP updated via dedicated subresource.
- `DELETE /wedding/guests/{guestId}`: Invalidate personalized link, remove embedded RSVP; preserve email batch metadata.
- `PUT /wedding/guests/{guestId}/rsvp`: Organizer records overall RSVP manually; pending resets count and respondedAt. Capacity and event rules as public RSVP.
- `PUT /public/invitation/rsvp`: One overall RSVP; no PENDING from guest; capacity and nonempty eventIds checked atomically. Last valid response wins.

### Digital invitations

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/wedding/guests/{guestId}/invitation` | M | — | 200 ShareInvitation |
| GET | `/public/invitation` | I | — | 200 PublicInvitation |
| POST | `/wedding/invitation-email/batches` | M | GuestEmailCreate | 201 EmailBatch / 200 EmailBatch, 202 EmailBatch |
| GET | `/wedding/invitation-email/batches` | M | — | 200 EmailBatch[] + pagination |
| GET | `/wedding/invitation-email/batches/{batchId}` | M | — | 200 EmailBatch |
| GET | `/wedding/invitation-email/availability` | M | — | 200 EmailAvailability |

**Operation rules:**

- `GET /wedding/guests/{guestId}/invitation`: Return only own guest link/WhatsApp text and derived latest email submission result. canSend false if no assigned events.
- `GET /public/invitation`: Token selects exactly one guest and assigned events. No guest contact data or other guest information.
- `POST /wedding/invitation-email/batches`: Manual batch of up to 20 unique valid guest IDs. Reserve global quotas before Resend. Existing identical key returns 200, in-flight/unknown returns 202; no blind resend.
- `GET /wedding/invitation-email/batches`: Wedding-owned guest batches only; organizer-invite batches visible only to ADMIN to preserve organizer management boundary.
- `GET /wedding/invitation-email/batches/{batchId}`: Wedding batch status; ADMIN required for organizer-invite batches. ACCEPTED is not delivered.
- `GET /wedding/invitation-email/availability`: Capped actionable guest capacity and reset hint; no exact global per-wedding usage or organizer allocation exposed.

### Expenses

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/wedding/expenses` | M | — | 200 Expense[] + pagination |
| POST | `/wedding/expenses` | M | ExpenseCreate | 201 Expense |
| GET | `/wedding/expenses/{expenseId}` | M | — | 200 Expense |
| PATCH | `/wedding/expenses/{expenseId}` | M | ExpensePatch | 200 Expense |
| DELETE | `/wedding/expenses/{expenseId}` | M | — | 204 — |
| GET | `/wedding/expenses/summary` | M | — | 200 ExpenseSummary |

**Operation rules:**

- `GET /wedding/expenses`: Current wedding only. Stable sort and bounded cursor; see guide.
- `POST /wedding/expenses`: Positive integer paise; optional same-wedding event/vendor.
- `GET /wedding/expenses/{expenseId}`: Current wedding resource.
- `PATCH /wedding/expenses/{expenseId}`: Edit actual spend; never auto-create from vendor agreed cost.
- `DELETE /wedding/expenses/{expenseId}`: Delete expense only.
- `GET /wedding/expenses/summary`: Total actual expenses and category breakdown; same filter semantics as list.

### Vendors

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/wedding/vendors` | M | — | 200 Vendor[] + pagination |
| POST | `/wedding/vendors` | M | VendorCreate | 201 Vendor |
| GET | `/wedding/vendors/{vendorId}` | M | — | 200 Vendor |
| PATCH | `/wedding/vendors/{vendorId}` | M | VendorPatch | 200 Vendor |
| DELETE | `/wedding/vendors/{vendorId}` | M | — | 204 — |

**Operation rules:**

- `GET /wedding/vendors`: Current wedding only. Stable sort and bounded cursor; see guide.
- `POST /wedding/vendors`: Create selected/booked vendor; optional agreed cost, no payment system.
- `GET /wedding/vendors/{vendorId}`: Current wedding resource.
- `PATCH /wedding/vendors/{vendorId}`: Validate related events; null agreed cost is unknown.
- `DELETE /wedding/vendors/{vendorId}`: Unlink vendor from expenses; do not delete expenses.

### Wedding website

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/wedding/website` | M | — | 200 WebsiteSettings |
| PATCH | `/wedding/website` | M | WebsitePatch | 200 WebsiteSettings |
| GET | `/public/websites/{slug}` | P | — | 200 PublicWebsite |

**Operation rules:**

- `GET /wedding/website`: Read slug, public flag and selected photo IDs; frontend can preview with organizer data.
- `PATCH /wedding/website`: Publish/unpublish and customize unique normalized slug; selected READY own photos only; public site never includes gallery token.
- `GET /public/websites/{slug}`: Published websites only; safe public projection and event list cursor (max 30); no RSVP directory, private gallery data or contacts.

### Livestream

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/wedding/livestream` | M | — | 200 LivestreamSettings |
| PUT | `/wedding/livestream` | M | LivestreamWrite | 200 LivestreamSettings |

**Operation rules:**

- `GET /wedding/livestream`: Single configured stream.
- `PUT /wedding/livestream`: Replace config. If enabled, eventId and supported YouTube URL required. Parse to validated video ID; never fetch arbitrary URL. Disabled may clear both.

### Photos & QR

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/wedding/gallery` | M | — | 200 GallerySettings |
| PATCH | `/wedding/gallery` | M | GalleryPatch | 200 GallerySettings |
| GET | `/wedding/gallery/link` | M | — | 200 GalleryLink |
| GET | `/wedding/photos` | M | — | 200 Photo[] + pagination |
| POST | `/wedding/photos/uploads` | M | UploadCreate | 201 UploadIntent / 200 UploadIntent |
| POST | `/wedding/photos/uploads/{uploadId}/complete` | M | — | 200 Photo / 202 UploadPending |
| GET | `/wedding/photos/{photoId}/download` | M | — | 200 DownloadLink |
| DELETE | `/wedding/photos/{photoId}` | M | — | 204 — |

**Operation rules:**

- `GET /wedding/gallery`: Upload flag and wedding storage counters; includes covers.
- `PATCH /wedding/gallery`: Toggle guest uploads, not gallery viewing. No automatic deletion.
- `GET /wedding/gallery/link`: Recover authorized private share URL; render downloadable QR locally in frontend.
- `GET /wedding/photos`: READY photos, default all kinds; signed view links expire. Sort newest first.
- `POST /wedding/photos/uploads`: Reserve wedding/global bytes, create staging intent, issue signed POST policy. Same key returns original result, without extending permission.
- `POST /wedding/photos/uploads/{uploadId}/complete`: Verify staged generation and actual image, promote create-only, settle counters once. Repeated completion returns same photo with fresh read URL. 202 when finalization pending.
- `GET /wedding/photos/{photoId}/download`: Return expiring signed download URL for own READY photo; safe filename.
- `DELETE /wedding/photos/{photoId}`: Hide object, clear public refs, delete exact generation and settle quota; 503 if cleanup still pending (retry same DELETE). Already absent returns 204 without revealing other tenants.

### Guest photo uploads

| Method | Path | Access | Request schema | Success status and data schema |
|---|---|---|---|---|
| GET | `/public/gallery` | G | — | 200 GalleryInfo |
| GET | `/public/gallery/photos` | G | — | 200 GuestPhoto[] + pagination |
| POST | `/public/gallery/uploads` | G | GuestUploadCreate | 201 UploadIntent / 200 UploadIntent |
| POST | `/public/gallery/uploads/{uploadId}/complete` | G | — | 200 GuestPhoto / 202 UploadPending |

**Operation rules:**

- `GET /public/gallery`: Token-authorized gallery header; no internal metadata or accounts.
- `GET /public/gallery/photos`: READY GALLERY photos only; signed URLs and minimal metadata; newest first.
- `POST /public/gallery/uploads`: Verify gallery token, upload flag, rate limit and both quotas; guest may only upload GALLERY; direct signed POST.
- `POST /public/gallery/uploads/{uploadId}/complete`: Revalidate token and upload flag, exact intent actor binding; direct private publication after validation. Replays return same photo.


## 6. List filters and data interpretation

| Resource | Supported filters | Stable sort |
|---|---|---|
| Organizers | cursor, limit | joinedAt ascending, id ascending |
| Organizer invitations | cursor, limit | createdAt descending, id descending |
| Events | type, from/to (startAt, inclusive lower/exclusive upper) | startAt ascending, id ascending |
| Tasks | status, priority, assignedMembershipId, eventId, dueBefore (exclusive date) | dueDate ascending, id ascending |
| Guests | q (literal name/phone/email search), rsvpStatus, eventId | name ascending with consistent collation, id ascending |
| Expenses and summary | category, eventId, vendorId, from/to (expenseDate, inclusive lower/exclusive upper) | expenseDate descending, id descending |
| Vendors | category, eventId, q (literal name search) | name ascending, id ascending |
| Photos / public gallery | kind (organizer only; default both), cursor, limit | createdAt descending, id descending |
| Email batches | cursor, limit (manager only guest batches) | createdAt descending, id descending |
| Public site events | cursor, limit | startAt ascending, id ascending |

Validate filter enums, from < to, bounded text search escaping (no arbitrary regex or Mongo operators), filter referenced IDs within own wedding before or in query. Cursor binds to normalized filters; follow pagination using same params. Register literal paths such as /expenses/summary and /photos/uploads before dynamic routes in Express. Use projected app DTOs for service responses. For public site, data.eventPagination paginates only embedded events; couple, public selected photos and enabled livestream repeat across pages. Personalized invitation has bounded eventIds; no separate event-level RSVP. Dashboard upcoming events = startAt >= now, max five; upcoming tasks = incomplete, dueDate ascending, max five incl overdue (frontend labels overdue). daysUntilWedding uses wedding-local calendar arithmetic and signed days (0 wedding day, negative past); not +24h UTC differences. RSVP counts on dashboard across all guest records with response; invited group and headcount metrics count assigned events (nonempty eventIds); preserve historical RSVP if events deleted and show count labels explicitly. Dashboard expenses sum actual expense records, not vendor agreed cost. All counts are current at request time, not a transactional analytics snapshot.

## 7. Representative request/response contracts

Paths below prefix /api/v1. For cookie-authenticated writes omit cookie example for safety; require session cookie and X-CSRF-Token in every actual call.

### 7.1 Create wedding — POST /wedding

Request:
```json
{"brideName":"Ritika","groomName":"Rahul","title":"Ritika & Rahul's Wedding","weddingDate":"2027-02-14","city":"Bengaluru","location":"Grand Ballroom","description":"Join our celebration"}
```
201:
```json
{"success":true,"data":{"wedding":{"id":"65a100000000000000000010","brideName":"Ritika","groomName":"Rahul","title":"Ritika & Rahul's Wedding","weddingDate":"2027-02-14","city":"Bengaluru","location":"Grand Ballroom","description":"Join our celebration","coverPhotoId":null,"timezone":"Asia/Kolkata","currency":"INR","storage":{"usedBytes":0,"reservedBytes":0,"limitBytes":1000000000},"createdAt":"2027-01-05T05:00:00Z","updatedAt":"2027-01-05T05:00:00Z"},"membership":{"id":"65a100000000000000000002","weddingId":"65a100000000000000000010","role":"ADMIN"}}}
```
Atomic insert wedding + membership. Generate slug and gallery capability internally; default isPublished=false, uploads disabled, livestream disabled. A concurrent second insert conflicts on unique memberships.userId and cannot create orphan wedding. Cover uploaded subsequently and attached through PATCH /wedding. No user-supplied creation role.

### 7.2 Create event — POST /wedding/events

Request:
```json
{"type":"MEHENDI","name":"Mehendi","startAt":"2027-02-12T16:00:00+05:30","endAt":"2027-02-12T19:00:00+05:30","venue":"Grand Ballroom","address":"Bengaluru","description":"Join us for Mehendi"}
```
201:
```json
{"success":true,"data":{"id":"65a100000000000000000021","type":"MEHENDI","name":"Mehendi","startAt":"2027-02-12T10:30:00Z","endAt":"2027-02-12T13:30:00Z","venue":"Grand Ballroom","address":"Bengaluru","description":"Join us for Mehendi","createdAt":"2027-01-05T05:30:00Z","updatedAt":"2027-01-05T05:30:00Z"}}
```
End strictly after start; optional nullable end; overlaps permitted; overnight provide next date. No global cap on events.

### 7.3 Create task — POST /wedding/tasks

```json
{"title":"Confirm decorator","description":"Confirm flower arrangements","dueDate":"2027-02-08","priority":"HIGH","assignedMembershipId":"65a100000000000000000002","eventId":"65a100000000000000000021"}
```
201 returns Task with id, fields, status=TODO and timestamps. PATCH /wedding/tasks/:taskId with {"status":"COMPLETED"} returns updated task; reopen allowed. Assignee is membership ID not user ID, null clears. Use authorized references only.

### 7.4 Create guest / assign events — POST /wedding/guests

```json
{"name":"Rajesh Sharma","email":"rajesh@example.com","phone":"+919000000000","allowedCount":4,"eventIds":["65a100000000000000000021"],"notes":"Family invitation"}
```
201:
```json
{"success":true,"data":{"id":"65a100000000000000000030","name":"Rajesh Sharma","email":"rajesh@example.com","phone":"+919000000000","allowedCount":4,"eventIds":["65a100000000000000000021"],"notes":"Family invitation","rsvp":{"status":"PENDING","attendingCount":null,"respondedAt":null},"createdAt":"2027-01-05T06:00:00Z","updatedAt":"2027-01-05T06:00:00Z"}}
```
PATCH guest eventIds replaces complete array, not append. IDs distinct. Contact optional, duplicates allowed. Guest record without events remains valid; block sending email and new non-pending RSVP if none. GET /wedding/guests/:guestId/invitation returns personalized invitationUrl, whatsappText, canSend, lastEmailStatus (nullable, derived from prior batches; never claims WhatsApp delivery). Copy link or open WhatsApp compose with encoded text; no API integration. Preview by opening matching invitation URL; frontend renders personalized event list from live data. Never disclose notes/contact/other guests on public invitation.

### 7.5 Guest RSVP — PUT /public/invitation/rsvp

Header: X-Invitation-Token: <43-character capability>. Body:
```json
{"status":"ATTENDING","attendingCount":3}
```
200:
```json
{"success":true,"data":{"status":"ATTENDING","attendingCount":3,"respondedAt":"2027-02-01T10:00:00Z"}}
```
If allowedCount=4 and submitted attendance=5:
```json
{"success":false,"error":{"code":"RSVP_CAPACITY_EXCEEDED","message":"Attendance exceeds the number of guests allowed."},"requestId":"req_01"}
```
409. Decline uses {"status":"NOT_ATTENDING","attendingCount":0}. Guest never sets PENDING; organizer can reset to pending with {"status":"PENDING","attendingCount":null} via PUT /wedding/guests/:guestId/rsvp. Reset sets respondedAt=null. Organizer can record manual RSVP without guest login, same capacity and event validation for attending/decline. Repeated RSVP replaces current response; identical response may preserve respondedAt (recommended) and never adds attendance. Atomically filter allowedCount >= count and eventIds nonempty; check concurrent organizer allowedCount lowering against current confirmed count. Never derive capacity from frontend. No separate RSVPs per event.

### 7.6 Expenses and vendors

POST /wedding/vendors:
```json
{"name":"Example Decorators","category":"DECORATION","phone":"+919000000001","agreedCostPaise":10000000,"eventIds":["65a100000000000000000021"],"notes":"Venue flowers"}
```
201 returns Vendor; agreedCostPaise=10,000,000 is INR 100,000, not recorded expenditure. POST /wedding/expenses:
```json
{"title":"Decoration advance paid","amountPaise":2500050,"expenseDate":"2027-02-01","category":"DECORATION","eventId":"65a100000000000000000021","vendorId":"65a100000000000000000041","notes":"Actual payment made"}
```
201 returns Expense. GET /wedding/expenses/summary:
```json
{"success":true,"data":{"currency":"INR","totalPaise":2500050,"byCategory":[{"category":"DECORATION","totalPaise":2500050}]}}
```
No budget, payment schedule, deposit/balance ledger or automatic vendor payment. Deleting vendor unlinks historical expense only; deleting event clears references, not expense.

### 7.7 Publish public website and configure livestream

PATCH /wedding/website:
```json
{"slug":"ritika-rahul","isPublished":true,"selectedPhotoIds":[]}
```
200 returns WebsiteSettings. Slug normalized lower-case, reject reserved paths and collision (409 SLUG_TAKEN). Changing slug invalidates old path; no automatic alias. GET /public/websites/ritika-rahul returns couple header, current public event cards, explicitly selected READY photos, and optional live stream. Public website presentation never reveals private gallery capability or RSVP lookup directory. No generic public RSVP endpoint outside personal invitation; guests use their link. Unpublished returns 404. Publish may be permitted without events (empty schedule). Cover displayed through temporary signed read permission. Guest uploads only publish directly to private gallery, not public website.

PUT /wedding/livestream:
```json
{"enabled":true,"eventId":"65a100000000000000000021","youtubeUrl":"https://www.youtube.com/watch?v=abcdefghijk"}
```
200:
```json
{"success":true,"data":{"enabled":true,"eventId":"65a100000000000000000021","youtubeVideoId":"abcdefghijk"}}
```
Validate HTTPS allowed YouTube URL forms (watch, live, youtu.be, embed), exact host allowlist, single valid video ID. No network fetch to user URL, no arbitrary iframe, no streaming infrastructure. When disabled optional saved event/video may be cleared with both null; event deletion clears both and disables stream. Public website embeds only enabled valid video ID, uses approved YouTube embed URL. Actual video availability is controlled by YouTube.

### 7.8 Private photo gallery and QR

GET /wedding/gallery/link -> 200 GalleryLink with galleryUrl. Frontend makes QR pointing to the same private link; download/print locally using QR library. QR scan opens private gallery with no Google login. No separate QR API or DB collection. Public GET /public/gallery with X-Gallery-Token returns couple names, title and flag; GET /public/gallery/photos supports paginated signed view URLs. PATCH /wedding/gallery {"guestUploadsEnabled":true} toggles upload only. No approval queue. Organizer GET /wedding/photos lists gallery/cover; guest projection excludes uploader identity, filenames, bucket/object keys, and cover images. GET download signed attachment URL for organizer. Photo deletion only organizer, not guest.

### 7.9 Upload intent workflow — organizer or guest

POST /public/gallery/uploads (or POST /wedding/photos/uploads), header X-Gallery-Token for guests, cookie+CSRF for organizers, Idempotency-Key: upload_2027_12345678.
```json
{"kind":"GALLERY","originalFileName":"wedding-photo.jpg","sizeBytes":2400000,"contentType":"image/jpeg"}
```
201 example (illustrative, invalid signing values; actual form returned by GCS signing service):
```json
{"success":true,"data":{"id":"65a100000000000000000051","state":"RESERVED","expiresAt":"2027-02-14T10:10:00Z","upload":{"method":"POST","url":"https://storage.googleapis.com/example-private-bucket/","fields":{"key":"example-stage-key","policy":"<signed-policy>","x-goog-signature":"<signature>"}},"photoId":null}}
```
Browser builds multipart form with every returned field unchanged, then file last; POST to GCS, not API (do not send app session or capability to GCS). Signed policy pins staging key, expected exact size/range and allowed content type. Configure bucket CORS only for frontend. Backend chooses object keys. POST /public/gallery/uploads/:uploadId/complete (no request body) or matching organizer completion; 200 returns GuestPhoto/Photo, 202 UploadPending if another finalizer holds lease or reconciliation still in progress, 410 expiry for unrecoverable intent. Backend validates actual bytes and signature/dimensions, verifies stage generation, promotes exact validated generation to immutable final key with create-only precondition. Commit publication and quota settlement in MongoDB once. No immediate publication before file validation. Repeated completion returns same photo with a fresh signed view URL; if photo deleted return 404. Don't reopen expired intents. Replays of init same key/payload return existing state; for expired/failed return terminal intent with upload=null (no extension). For completed replay give photoId, upload=null. For FINALIZING do not reissue writable permission. Guest flag and capability checked both init and completion. If flag disabled after prior successful completion, do not expose new upload capability; normal read access still valid.

Reserve both wedding (1,000,000,000 bytes) and application (4,000,000,000 bytes) quota before issuing credentials; includes maximum temporary duplication (stage plus final). Enforce 5,000,000 actual bytes max; reject oversized declared request at validation (422, or 413 body/actual size) and verify bounded actual image MIME. Stage object can be overwritten while its policy remains live; reserve against worst-case live bytes and any retained generations, keep reserve until expired+cleanup. Pin stage generation when promoting, never expose final key for browser mutation. Disable version accumulation and account for soft-delete billing/retained bytes; verify actual cloud behavior before public launch. Use 10-min policy and <=15-min read URL validity. On failure or crash reconcile object state and release reservation exactly once after cleanup/expiry; do not TTL-delete unresolved intents. Internal maintenance command or opportunistic cleanup on protected routes; no external queue. If direct constrained upload cannot be verified, use bounded streaming or block uploads. No image processing pipeline; only bounded format/content verification. Guest files READY and visible privately directly after successful finalization. Retained published photos never automatically removed. Quota is not billing guarantee. Delete hides immediately, clears references and deletes exact generation; decrement counters only after GCS confirms deletion and transaction settles once. Retry 503 cleanup pending safely, never double-credit.

### 7.10 Manual invitation email batch

POST /wedding/invitation-email/batches, required Idempotency-Key: batch_invite_12345678:
```json
{"guestIds":["65a100000000000000000030","65a100000000000000000031"]}
```
201 example:
```json
{"success":true,"data":{"id":"65a100000000000000000061","kind":"GUEST_INVITATION","status":"PARTIAL","recipients":[{"guestId":"65a100000000000000000030","status":"ACCEPTED","updatedAt":"2027-02-01T10:00:00Z"},{"guestId":"65a100000000000000000031","status":"FAILED","errorCode":"RECIPIENT_REJECTED","updatedAt":"2027-02-01T10:00:00Z"}],"createdAt":"2027-02-01T10:00:00Z","updatedAt":"2027-02-01T10:00:00Z"}}
```
Validate all 1–20 unique IDs, same tenant, email and assigned events before reserving; invalid guest blocks whole batch prior to sending (422 or generic 404 for inaccessible). Obtain immutable normalized request digest and actor binding. Reserve daily, monthly and guest allocation atomically with batch insert. Call Resend outside transaction, using provider idempotency key derived from batch ID. Store safe per-recipient status; ACCEPTED indicates provider accepted, not delivered. If duplicate key same actor/payload, return existing batch 200 or 202 if unresolved; mismatched payload/actor 409. Do not send a second batch. Unknown timeout -> UNKNOWN, preserve quota; return 202 batch if persisted; query batch status, reconcile only with verifiable provider response and within provider dedup window. New manual key only for clearly failed unsent recipients; no automatic retry or next-day scheduling. Whole pre-submission provider unavailable -> 503, no send; post-reservation failure leaves trackable batch. Email quota exhaustion -> 429 with reset hint; WhatsApp/copy unaffected. Model assumes current account quotas from approved schema (100/day, 3,000/month with proposed guest allocation 80/day, 2,400/month; remaining 20/day and 600/month reserved for organizer invites). Verify actual account plan, reset boundaries and idempotency retention before enabling. Sending domain unresolved; no verified production sender = EMAIL_NOT_CONFIGURED, guest email delivery not release-ready. Organizer invite email POST /wedding/organizer-invitations/:invitationId/email uses raw token from original join fragment to reconstruct link and verifies hash/expiry and invitedEmail; one recipient, admin-only, same idempotency rules. Do not log raw token; raw token never returned on invite list; if lost, revoke pending link and create another. Never claim sending domain exists.

## 8. Critical transactions and idempotence

| Operation | Required invariant / failure handling |
|---|---|
| Wedding creation | Wedding + first Admin membership atomic; unique memberships.userId. ON retry after uncertain creation, GET /auth/session and GET /wedding before repeating. |
| Organizer accept | Guard wedding, verify valid pending token, unique membership, consume once. If ambiguous retry and already joined, GET /auth/session truth; no second membership. |
| Role change/removal | Shared mutable wedding.membershipVersion guard inside transaction, adminCount >= 1 after mutation; resolve acting admin on retry. Remove releases task assignment and revokes removed admin's pending invites. |
| Event/vendor deletion | Guard relation writes; remove linked IDs/unset references; expense/task records persist and live stream clears if related event removed. |
| Guest deletion | Embedded invitation and RSVP expire immediately; prior email batch history retained. |
| RSVP / allowance update | Conditional single-document update protects capacity, eventIds. No count increment for repeat. |
| Upload reservation | Unique weddingId + requestId; actor+body binding; conditional increments of wedding/global reserved; create intent, retry transient transaction conflict. An upload credential is not a photo. |
| Upload completion / deletion | GCS calls outside DB transaction, persisted leases and exact generation, atomic state transitions and counters. No duplicate publication or deletion credit. |
| Email batch | Unique weddingId + requestId; actor+payload binding, quota reservation; provider call outside DB transaction with stable provider key; track uncertain results. |

Generic CRUD POST has no new idempotency collection. Disable duplicate submit in frontend; on network ambiguity refetch before creating again. Mandatory Idempotency-Key only on upload initialization and email submission (existing persistence). For photo deletion, 204 if never existed/other-tenant/no longer visible and deletion already settled; if owned DELETING with unfinished settlement return 503 and permit retry. PATCH same values safe, PUT RSVP overwrites rather than increments, logout session revocation checked. No blind retries of stateful external calls. Idempotency key 16–128 ASCII URL-safe chars, random per attempt and stable until result known; never sent to other tenant. RequestId response is tracing ID, not idempotency key. Retry-After and bounded backoff only for retry-safe GETs, idempotent replay and known resumable ops.

## 9. Security, performance, deployment and observability

- Middleware order: trusted proxy config and request ID; secure headers, exact allowed origins/CORS; bounded JSON parser; per-route rate limiting; session or capability verification; role/tenant context; CSRF for cookie writes; strict Zod schema; controller/service; explicit DTO serializer; centralized errors. CSRF token header only for cookie-auth writes; OAuth state handles callback CSRF. Custom capability headers accepted only on relevant public routes. No wildcard credentialed CORS. Capability pages use no-referrer and no analytics; strip query and token-bearing headers from logs.
- Never accept raw Mongo filters from user; validate object IDs and include weddingId on every tenant query and aggregation, populate same-tenant associations only. 404 on inaccessible object, 422 generic invalid linked ID. Membership must be resolved fresh on each protected request; authorized transactions recheck critical role. No cross-tenant shared cache. All API private and capability responses Cache-Control: no-store (including auth session); public site also no-store MVP to honor unpublish and live updates; signed media URL may outlive config up to expiry. Do not cache cookie mutations/proxy errors. TLS required. CSP restrict scripts/frames (allow YouTube embed on site when necessary). Plain text user input escaped, no arbitrary HTML/rendered markup.
- Direct GCS upload avoids routing large binary file through Vercel/Render; GCS bucket private; exact CORS origin. Validate maximum size, detected type, and dimensions. Signature-bound credentials short-lived, no filename paths. Sanitized attachment filenames via download link; no guest download API required beyond viewing authorized media.
- Host-only session cookie is appropriate only if same-origin proxy tested. Render may cold-start; display loading/error state, retry GET with backoff, never treat 502/503 as confirmed write failure. Persist all sessions, reservations, rate buckets and batch state in MongoDB. No in-memory scheduled worker, no Redis. Use reusable MongoDB connection; indexes from approved schema. Scope dashboard aggregations; pagination and sparse lookups. Static route priority before path-ID. Add indexes only after query profiling (e.g., emailBatches weddingId + kind + createdAt or recipients.guestId for last email status; guest eventIds or name search if needed).
- Separate development/production data and secrets. Google OAuth client secret, Mongo URI, token encryption/HMAC keys, GCS signer, Resend API key only in backend env. Avoid secrets in Next.js NEXT_PUBLIC variables, commits, logs or OpenAPI examples. Least privilege, account/bucket region and billing settings reviewed. Render free/Vercel free terms and real quotas gate release; no provider configured by this design.
- Minimal structured metrics: route template, status, duration, request ID, safe error code; no guest names/email/phone, raw IDs from capabilities, OAuth credentials, signed forms/URLs or stack in response. Health endpoint liveness only; internal readiness diagnostics remain private. Log only safe aggregate quota/deletion failures. Operational reconciliation command not a public endpoint.
- Use contract-first development: OpenAPI import into Swagger UI or compatible API client; TypeScript DTOs and Zod schemas matched to contract; Mongoose validators and transaction logic. Server-side validation cannot rely on OpenAPI alone. Update contracts versioned with code. Publish API docs only in local/dev or access-controlled mode; no free third-party docs service needed.

## 10. Release and testing checklist

| Test | Expected |
|---|---|
| OAuth callback success/denied/tampered state | Session only for valid state and verified Google identity; trusted redirect, no token leak |
| Session expires / logout / user removed | Protected data denied; role/membership updated without new login |
| Missing/invalid CSRF, foreign origin | Cookie-auth mutation rejected |
| Two simultaneous wedding creates/joins | One membership maximum; no orphan wedding |
| Concurrent last-admin removal/demotion | At least one admin remains |
| Manager admin endpoint | 403, no changes |
| Cross-wedding ObjectId/linked ID | Generic 404 or invalid association; no leak |
| Duplicate / expired organizer invite | Only first valid accept succeeds |
| Event overnight and bad date | Valid UTC conversion; invalid date rejected |
| CRUD filter/cursor/search | Stable pagination, no injection, no tenant crossing |
| RSVP > capacity and concurrent allowance decrease | 409 on invalid write, invariant always holds |
| Pending reset / decline | Null / zero counts respectively, no duplicate totals |
| Guest event assignment deleted | New RSVP/send blocked if no events; historical RSVP preserved |
| Expense precise minor units and historical links | Correct sums, vendor agreement excluded |
| Website publish/unpublish and slug collision | Public projection only; 404 old/unpublished, collision 409 |
| Live URL malicious/non-YouTube | Rejected; no SSRF or unsafe embed |
| Private gallery token missing/invalid | 404; no accounts requested |
| Guest upload disabled or cover kind | 403 or 422; no published photo |
| Parallel uploads exceed 1 GB or 4 GB | No over-reservation; temp headroom accounted |
| 5 MB actual and MIME mismatch | Oversized/invalid rejected; safe cleanup |
| Upload replay/expire/crash after copy | At most one READY photo, no duplicate quota credit; state recoverable |
| Photo delete concurrent with reads | Hidden promptly; signed URLs expire, object deletion and quota settlement once |
| Send 20 unique guests; 21 or duplicate | Valid batch accepted/submission tracked; invalid rejected before quota reservation |
| Retry same batch or provider timeout | No blind duplicate; persisted statuses/unknown quota |
| Daily/monthly exhausted | 429, no provider submission, share link works |
| Production email domain not configured | Explicit 503; no false claim of email success |
| Render cold start/proxy OAuth/CORS | Browser-friendly handling, verified cookie/redirect forwarding |
| OpenAPI request/response contract | Schema validation for happy/error paths plus negative tests; permissions and transactions verified separately |

### 11. Implementation sequence

1. Express app, validation, response/error middleware, Mongo connection and secure OAuth/session flow.
2. Wedding, memberships, organizer invites and permissions with transaction tests.
3. Events, tasks, guests, invitation capability and RSVP.
4. Expenses, vendors and dashboard queries.
5. Public website, slug and YouTube livestream settings.
6. Private gallery, QR generation, upload reservations, GCS direct upload, finalize/download/delete/reconcile.
7. Resend manual batches, quota/ambiguous result handling once domain available.
8. Contract tests, mobile browser tests, deployment and security/limits checks.

### 12. Decisions and limitations for owner review

Proposed technical defaults include Zod, OpenAPI 3.1.0, singular wedding paths, session CSRF header, cookie name, capability fragments and headers, signed POST policy upload, role-specific control for organizer-invite email, pagination/field bounds and manual RSVP organizer write endpoint. These implement existing functionality; no new business feature or DB collection is required. Review exact auth library (initial preference Better Auth), production origin proxy, email sending domain, provider quotas/free-tier billing and GCS policy/versioning. The 68 operations include supporting reads, authorization, technical upload and email states, and one liveness route, not 68 business features. No API is live; no database/bucket/deployment was provisioned, no provider traffic or integration tests run. JSON contract validated for internal references, operation uniqueness, path parameters, CSRF declaration, JSON Schema structure and representative request examples, not against a running service or a full external OpenAPI validator.

### References

- Approved Make_My_Marriage_MongoDB_Schema_Design_v1.0.md (v0 Library revision, user approved).
- OpenAPI 3.1 specification: https://spec.openapis.org/oas/v3.1.0
- Google OpenID Connect: https://developers.google.com/identity/openid-connect/openid-connect
- OWASP CSRF prevention: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
- GCS form uploads: https://cloud.google.com/storage/docs/xml-api/post-object-forms
- GCS generation preconditions: https://cloud.google.com/storage/docs/request-preconditions
- Resend batch idempotency: https://resend.com/changelog/batch-idempotency-keys
