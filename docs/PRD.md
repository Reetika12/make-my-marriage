# Make My Marriage — Product Requirements Document

| Document control | Value |
|---|---|
| Product | Make My Marriage |
| Scope | Approved Version 4.0 MVP — 15 modules |
| Document status | Repository-ready reconstruction from the approved conversation and companion schema/API designs |
| Authentication revision | Latest Google-only authentication decision supersedes earlier email/password, password reset and OTP requirements |
| Audience | Product owner, design, engineering, QA |
| Baseline date | 31 December 2026 (IST) |

**Source note:** The earlier PRD was available in the project discussion, not as a separately retrievable original file. This document consolidates its approved MVP scope and subsequent decisions; it is not a verbatim export of the earlier PRD. The supplied MongoDB schema and REST/OpenAPI designs provide the detailed implementation contracts. No additional business feature is authorized by this reconstruction.

## 1. Product overview

Make My Marriage simplifies the coordination of Indian weddings for couples and their families. It is a single wedding workspace where organizers can manage ceremonies, tasks, guests and invitations, track actual expenses and selected vendors, publish a couple website, share photos, and configure a YouTube livestream.

### 1.1 Goals

- Replace scattered spreadsheets, messages and notes with a shared wedding dashboard.
- Let multiple trusted organizers collaborate within one wedding without complex roles.
- Give guests easy, account-free access to their personalized invitations, overall RSVP and private gallery.
- Keep the public wedding website distinct from private organizer and guest data.
- Deliver a focused, responsive MVP using the approved low-cost architecture.

### 1.2 Non-goals

No multi-wedding planning accounts, wedding switching, custom roles, guest accounts, separate family-member records, per-event RSVP, shopping lists, vendor discovery/marketplace, budget allocations, payment processing, vendor payment schedules, document repository, photo albums, moderation queues, native livestream infrastructure, social/WhatsApp API integration, automated notifications or bulk background email jobs. No wedding deletion workflow in MVP. Earlier brainstorming on these subjects is not part of the final scope.

### 1.3 Target users

- **Admin:** Usually the bride, groom or primary wedding creator. Full organizer access and administration of wedding membership.
- **Manager:** A trusted family member, friend or coordinator. Broad access to wedding operations but no organizer administration.
- **Guest:** A primary invitee or person holding the private gallery link; no account required.
- **Public visitor:** Anyone visiting a published wedding website or the product landing page.

### 1.4 Core journeys

1. Organizer signs in using Google → creates a wedding or redeems an organizer invitation → dashboard.
2. Admin issues a private manager link → invited organizer signs in → redeems link → joins same wedding.
3. Organizers create ceremonies, tasks, contact records, expenses and selected vendor records.
4. Organizer assigns events to a guest → shares a unique invitation via link, email or WhatsApp share → guest submits overall RSVP.
5. Organizer publishes the couple website → visitors see public wedding details and the configured live video.
6. Organizer shares gallery URL/QR → guests view and, when enabled, upload photos → validated photos appear immediately in the private gallery.

## 2. Roles and global business rules

| Capability | Admin | Manager | Guest / public |
|---|---|---|---|
| Create a wedding | Signed-in user without membership becomes Admin | Not while a member | No |
| Edit wedding details/settings | Yes | Yes | No |
| Invite, revoke invitations, remove or change role of organizers | Yes | No | No |
| Read organizer roster | Yes | Yes | No |
| View organizer dashboard | Yes | Yes | No |
| Manage events, tasks, guests, invited events and RSVP | Yes | Yes | Own RSVP via invitation only |
| Send guest invitations | Yes | Yes | No |
| Manage actual expenses and selected vendors | Yes | Yes | No |
| Publish/edit wedding website and configure livestream | Yes | Yes | Public published view |
| Upload, delete, download and share organizer photos | Yes | Yes | No organizer actions |
| View private photo gallery | Yes | Yes | With gallery link |
| Contribute gallery photos | Yes | Yes | With link and upload permission enabled |

- A user may have at most one active wedding membership; one wedding may have many organizers.
- A wedding is created atomically with its first Admin membership. At least one Admin must always remain.
- Roles are ADMIN or MANAGER only. New organizer invite links grant MANAGER; an Admin may promote later. No custom permissions or side-based security roles.
- An authenticated account with no membership can create or join a wedding; it cannot access wedding data until membership exists.
- Wedding-scoped data is isolated server-side using `weddingId`. Never trust client-supplied tenant IDs. The wedding root ID is the scope; identity/session/global counter records are not tenant entities.
- Shared guest links grant narrow permissions, not dashboard access. Public visitors never receive private invitation tokens, guest contacts, task/expense data or gallery capabilities.
- User-facing dates and countdown use the wedding timezone (Asia/Kolkata by default). Currency is INR; store money in integer paise.
- The final approved API guide governs endpoint contracts and exact DTOs; the schema governs persistence. Resolve contradictory wording before implementation, never invent a new feature.

## 3. Functional requirements — 15 modules

### Module 1 — Authentication and account onboarding

**FR-01:** Sign in/sign up with Google OAuth. One account is created or found by stable Google subject. Display name and email are obtained through Google. An organizer signs in, sees their current wedding or onboarding, and can log out.

**FR-02:** Use server-managed revocable session cookies. Expired or invalid sessions return the organizer to sign-in; public guest pages do not require a session.

**FR-03:** Google handles account recovery. The previous application-managed forgot/reset-password requirement is superseded by the later Google-only architecture; no password, OTP, local email verification or reset screens are part of the latest baseline.

**User story:** As an organizer, I want to sign in with Google and reach the right wedding without remembering another password.

**Acceptance criteria**
- A first successful Google sign-in creates exactly one user and shows create/join onboarding if the account has no membership.
- Repeated sign-in by the same Google subject never creates a second account or wedding.
- An existing member lands in their wedding dashboard.
- Invalid OAuth responses, cancelled sign-in and expired sessions fail safely; logout invalidates the session.
- Organizer invite redemption requires Google sign-in but no separate invitation-email ownership verification.
- Guests can open personal invitations and galleries without authentication.

**Edge cases:** Google denial; callback replay or mismatched state; expired session; changed Google email; signed-in account already belonging to a wedding; revoked membership.

### Module 2 — Wedding creation and setup

**FR-04:** The first organizer creates a wedding using bride name, groom name, wedding title/name, wedding date, city and main location. Optional wedding description and cover image are supported. The description is also the website welcome message.

**FR-05:** Set default timezone and currency, generate a unique website slug and private gallery capability, and create the first Admin membership in one operation.

**User story:** As a bride or groom, I want to create our wedding workspace once and invite trusted organizers.

**Acceptance criteria**
- Required values are validated; optional fields can be left blank.
- Creation produces one wedding and one ADMIN membership, or neither if it fails.
- Existing members cannot create a second wedding.
- Wedding creation returns the new workspace; cover upload can be completed through the approved scoped photo flow.

**Edge cases:** Duplicate submit; concurrent create/join; invalid calendar date; failed cover upload; generated slug collision.

### Module 3 — Organizer management

**FR-06:** Admins can invite people with private one-use manager links, optionally deliver by email, list invitations, revoke unused links, and view organizers.

**FR-07:** Authenticated recipients with no membership can join through a valid link. Admins can remove, promote and demote members. Both roles can read the roster and select organizers for task assignment.

**User story:** As an Admin, I want to involve family members without losing control of membership.

**Acceptance criteria**
- Only Admins issue/revoke links and change/remove memberships.
- Redeeming an unused, unexpired link atomically creates a MANAGER membership and marks the link consumed.
- A link does not require the Google account email to match a delivery email.
- Admin can promote a Manager after joining; removal/demotion of final Admin is rejected.
- Removed organizers lose wedding access immediately; their existing tasks become unassigned and historical work is preserved.
- Removed Admin's outstanding links are invalidated as defined in the API guide; expired/revoked/used links are rejected.

**Edge cases:** Simultaneous redemption; concurrent final-Admin demotion/removal; recipient already in a wedding; forwarded link redeemed by a different account (accepted MVP risk); inviter removed before redemption. Follow the REST contract: invite as MANAGER, not direct ADMIN.

### Module 4 — Wedding dashboard

**FR-08:** Provide the central organizer view with couple names/title, wedding date and countdown, total events, tasks and completion progress, guests invited and RSVP summary, confirmed attending people, actual expense total, and selected vendor count.

**FR-09:** Show a short list of upcoming events and incomplete upcoming tasks. Admin sees access to organizer administration; Manager sees the same operational summaries without restricted actions.

**User story:** As an organizer, I want to understand current wedding preparation at a glance.

**Acceptance criteria**
- Counts and sums are computed from current wedding-scoped records; no separate source of truth for dashboard values.
- Invited count represents guests assigned at least one event, not individual people; RSVP and attendance counts are clearly labeled.
- Actual expense totals match expense summaries; vendor agreed costs are not counted as spend.
- Upcoming lists are sorted by date and show meaningful empty states, including on a fresh wedding.
- Countdown handles wedding day and past dates accurately.
- No real-time updates, notification center, planned-budget comparisons or payment-due widgets are required.

**Edge cases:** Zero tasks (no divide-by-zero), all tasks complete, no upcoming events, midnight in wedding timezone, past wedding, deleted guest, missing optional values.

### Module 5 — Wedding events and ceremonies

**FR-10:** Organizers can create, view, edit and delete an unlimited number of wedding events. Supported starting types: Engagement, Roka, Mehendi, Haldi, Sangeet, Cocktail, Wedding, Reception and Custom.

**FR-11:** Event fields include type, name, date/start time, optional end time, venue, optional address and description. Guest invitations, tasks, expenses, vendor associations and livestream can reference an event.

**User story:** As an organizer, I want to manage every ceremony separately and keep its details consistent across invitation and website views.

**Acceptance criteria**
- A custom event is created without adding a new enum value.
- Date/time/venue validation is enforced; end time must be later than start time if provided.
- Events are listed chronologically and edits are reflected in subsequent invitations and public website reads.
- Event deletion safely removes guest/vendor links, clears task/expense event references and clears a related stream; unrelated records remain.
- Overlap is permitted and there is no fixed total number of ceremonies.

**Edge cases:** Overnight event requires an explicit next-day end; two ceremonies on same day; event with no guests; invalid or cross-wedding association; event deleted after guest response.

### Module 6 — Task and checklist management

**FR-12:** Create, view, edit and delete internal tasks. Fields: title, optional description, due date, priority (LOW/MEDIUM/HIGH), status (TODO/IN_PROGRESS/COMPLETED), optional assigned organizer and optional related event.

**FR-13:** Organizers can list/filter tasks, update status, assign/reassign or unassign, and reopen completed tasks.

**User story:** As an organizer, I want to see who owns each item and when it is due.

**Acceptance criteria**
- New task defaults to TODO and MEDIUM if omitted.
- Assigned organizer and event must belong to the same wedding.
- Changing a task to COMPLETED updates dashboard completion; reopening is allowed.
- Deleting an event or removing an organizer unlinks the task without deleting it.
- Invalid dates/status/priority are rejected.

**Edge cases:** Past due date; unassigned task; assignee removed concurrently; linked event deleted. No dependencies, approvals, subtasks, shopping module or automated reminders.

### Module 7 — Guest management and overall RSVP

**FR-14:** Create, view, edit and delete primary invitee records. Store name, optional email and phone, allowed guest count including the primary invitee, RSVP status, attending count and optional notes. List/search/filter guest records.

**FR-15:** One overall RSVP per primary invitee group. Statuses: PENDING (attending count null), ATTENDING (1 through allowed count), NOT_ATTENDING (0). An organizer can manually record or reset the response; a guest holding the invitation link can submit/update yes or no, never PENDING.

**User story:** As an organizer, I want to invite Rajesh Sharma and up to four people without recording each family member separately.

**Acceptance criteria**
- Guest creation defaults RSVP to PENDING and generates a unique personal invitation.
- Allowed count is a positive integer and attending count cannot exceed it; confirmed count cannot be made invalid by lowering capacity.
- Guest can submit and update permitted overall RSVP without logging in.
- Responding yes requires at least one attendee; no records zero.
- Deletion invalidates the link and removes that RSVP from summaries.
- Shared phone/email/name values may be legitimate and are not unique identities.

**Edge cases:** Shared contact, missing email/phone, duplicate name, invalid attendance, simultaneous RSVP and capacity edit, guest deleted before submission, no invited events. No per-person or per-event RSVP, family grouping database, guest accounts or separate tags/import-export features in this simplified baseline.

### Module 8 — Event-wise invitations

**FR-16:** Select which existing wedding events a primary guest group is invited to by associating event IDs. Selection is independent of a guest's single overall RSVP.

**User story:** As an organizer, I want a guest to attend Cocktail, Wedding and Reception but not necessarily Haldi or Mehendi.

**Acceptance criteria**
- Organizers can add/remove event selections, without changing global ceremony details.
- A personal invitation displays only the selected events and latest event details.
- Repeated event IDs are not stored; all referenced events belong to the same wedding.
- A guest with no selected events is retained as a contact but cannot be sent an invitation or submit a new RSVP.
- If all invited events are removed after an RSVP, preserve the existing historical response, display no-events state and prevent a new response until an event is reattached.

**Edge cases:** Assign invalid event; delete last event; change an event after invitation sent; add events after existing RSVP; concurrent guest update and event deletion. Do not infer separate event-level attendance counts.

### Module 9 — Digital wedding invitations

**FR-17:** Each guest has a private, unique, high-entropy invitation URL. Organizer can retrieve/preview/copy it. Guest page shows bride/groom names, invitation message, relevant events, venue details and overall RSVP interface.

**FR-18:** Share via platform email using Resend, or via prefilled WhatsApp share text containing the unique URL. No WhatsApp backend, SMS sending, automated reminders or message scheduling.

**FR-19:** Manual email batches of up to 20 recipients, subject to global configured daily/monthly quota and recipient validity. Display submission result; an accepted submission does not guarantee delivery.

**User story:** As an organizer, I want to send a personal link that lets guests respond quickly.

**Acceptance criteria**
- Each valid link reads only that group's invitation, not other guests, notes or contact data.
- Invalid or deleted links return a safe unavailable state.
- RSVP control respects remaining allowed count and supports updated responses.
- Missing contact email blocks email for that guest, but their link can still be shared.
- Email batch does not exceed 20, requires assigned events, avoids duplicate recipient IDs, handles partial failure, quota exhaustion and provider uncertainty without blind retry.
- WhatsApp share opens shareable text/link without sending through a platform WhatsApp API.

**Edge cases:** Stale preview, forwarded personal link (holder can change RSVP), missing invite events, invalid email, rate limit, provider timeout after accepting a message, repeated batch submission. Free sender-domain setup is unresolved; the copy/share path must work without email.

### Module 10 — Expense tracking

**FR-20:** Organizers can create, edit, delete and list actual expense entries: title, amount, expense date, category, optional event, optional selected vendor and optional notes.

**FR-21:** Show expense totals and category breakdown. Categories: venue, catering, photography, decoration, clothing, jewelry, entertainment, travel, gifts, invitations and miscellaneous.

**User story:** As a couple, we want to know how much money we have actually spent.

**Acceptance criteria**
- Positive amounts are validated and stored as integer paise, with exact totals and INR display.
- Related event and vendor must belong to the same wedding.
- Filtering by category, date, event or vendor gives consistent list/summary totals.
- Updating or deleting an expense updates summaries.
- Deletion of a vendor or event unlinks expense references but preserves actual expenditure.

**Edge cases:** Decimal rounding, zero/negative amount, out-of-range amount, absent vendor/event, historical expenses after deleting vendor. No budgeting, allocations, deposit/balance tracking, paid/pending payment states or expense auto-creation from vendor cost.

### Module 11 — My Vendors

**FR-22:** Maintain selected or booked vendors: name, category, optional phone/email, optional agreed total cost, related events and notes.

**FR-23:** View/list/filter/edit/delete vendors; retain linked expense history when a vendor is deleted.

**User story:** As an organizer, I want to store our photographer's contact, agreed price, event assignments and service notes.

**Acceptance criteria**
- Vendor category/name is validated; multiple same-wedding events may be selected.
- Optional cost can be unknown; agreed cost is distinct from actual amounts spent.
- Organizer can link actual expenses explicitly, without generating an expense automatically.
- Vendor deletion clears expense vendor references but never erases expense history.

**Edge cases:** Unknown or zero agreed cost; duplicate names; multiple vendors of same category; event removal; vendor with existing expenses. No vendor search marketplace, booking/payment transactions, contracts, quotations or third-party vendor login.

### Module 12 — Wedding website

**FR-24:** Each wedding has a simple generated mini-site, using an editable unique URL slug. Organizers can preview, publish and unpublish.

**FR-25:** Published site shows couple names, wedding date/countdown, welcome description, event cards with venue and map links where available, cover/explicitly selected photos, and enabled livestream. Public access does not require login; personalized invitation RSVP requires possession of an invitation link, not lookup/search of private guest records.

**User story:** As a couple, we want a beautiful public site with schedule and important wedding information.

**Acceptance criteria**
- Default unpublished; after publication the normalized unique slug resolves publicly.
- Unpublishing removes public access and new public media grants.
- Conflicting, invalid or reserved slug is rejected; existing unique slug remains unchanged if update fails.
- Public data is limited to explicitly public fields; no guest roster, private notes, invitations, organizer data, or gallery token.
- Only same-wedding READY photos selected for public display are included.
- Website reflects current event details and selected livestream settings.
- Public viewing does not make the entire gallery discoverable.

**Edge cases:** Website not published, changed slug, missing cover, selected photo deleted, no events, no address, stream disabled or unavailable. Map links only; no Google Places discovery required.

### Module 13 — Photo gallery, guest uploads and QR sharing

**FR-26:** Organizers upload, view, download and delete wedding photos. A private unlisted gallery URL is available to share; one wedding-level QR code can be generated and downloaded for printing.

**FR-27:** Guests can access the private gallery with the URL/QR without an account. When organizers enable uploads, guests can contribute valid images directly; uploaded photos publish immediately to the private gallery after validation. No organizer approval queue.

**FR-28:** Storage limits: 1 GB per wedding, 4 GB application-wide, 5 MB per image (decimal bytes); covers count. No automatic deletion of retained photographs. Failed temporary uploads may be cleaned as technical housekeeping.

**User story:** As a guest, I want to scan a QR at the venue, upload my photos and view shared images without signing up.

**Acceptance criteria**
- Gallery link capability is separate from personal invitation URLs and public website; absent/invalid link cannot read gallery.
- Guest uploads default off; viewing may remain available when uploads are disabled.
- Guests may upload gallery images only; cannot delete existing images, upload covers or access organizer controls.
- Validated images become visible without moderation; unvalidated or failed objects are never listed.
- Both quotas and maximum image size are enforced even for simultaneous requests; no public bucket or permanent media URL.
- Organizer can delete a photo and recover storage only after safe deletion of the object, with references cleared.
- QR encodes the private gallery link and works on mobile; one wedding-level code suffices.
- Retained photos persist until organizer explicitly deletes them. Public website shows only explicitly selected images.

**Edge cases:** Invalid link, leaked gallery link (possession grants access), uploads disabled mid-flight, unsupported file, fake MIME, oversized image, quotas full, duplicate completion, storage provider error, abandoned temporary upload, photo deletion with an existing signed URL. Signed media access expires; do not promise immediate revocation of already distributed grants. No albums, per-event QR codes, facial recognition, image-processing pipeline or public gallery directory.

### Module 14 — Wedding settings

**FR-29:** Organizers can review and update approved shared wedding details: title, bride/groom, date, city, main location, welcome description and cover image; access related website, gallery and livestream settings.

**User story:** As a couple, we want to correct a changed date, location or cover after setup.

**Acceptance criteria**
- Both organizer roles can update normal wedding settings.
- Updates propagate consistently to dashboard, invitation and published website.
- Cover selection requires a valid READY COVER photo in the same wedding or explicit clearing.
- Role administration remains Admin-only and is not bypassed by a generic settings update.
- No switch/delete-wedding feature or provider secret editing through settings.

**Edge cases:** Invalid date or location, cross-wedding photo, deleted cover, concurrent edits, venue changes after link sharing. No separate redundant settings source of truth.

### Module 15 — YouTube livestream integration

**FR-30:** Organizer can configure a supported YouTube live/video URL and associated existing wedding event, enable or disable the single wedding stream configuration.

**FR-31:** When enabled on the published website, show an embedded YouTube player or a clear unavailable state. The app provides no video hosting, encoding or broadcasting infrastructure.

**User story:** As an organizer, I want relatives who cannot attend to watch our wedding via a YouTube livestream.

**Acceptance criteria**
- Enabling requires a valid supported YouTube URL and a same-wedding event.
- Store only validated video ID and configuration; never embed arbitrary HTML or fetch user-provided arbitrary URLs server-side.
- Published site displays stream when enabled; disabled stream is hidden.
- Deleting the associated event clears/disables the configuration.
- External player restrictions, offline stream or playback failure do not break the wedding site.

**Edge cases:** Malformed/non-YouTube link, deleted/private video, embedding disabled, invalid event, unpublished wedding site, provider outage. Single configured stream only; no provider account control, streaming analytics or paid infrastructure.

## 4. User experience and accessibility

- Premium, minimal and elegant visual system: sage green and warm ivory, modern wordmark and restrained imagery; consistent components and spacing.
- Public landing page explains the product without exposing wedding data. Organizer sign-in highlights Google authentication according to the current baseline.
- Dashboard navigation makes all approved organizer modules discoverable; administrative controls appear only for Admin, with server-side authorization regardless of visibility.
- Mobile-first guest invitation, RSVP, gallery upload and public wedding site; responsive organizer screens.
- Use label-associated inputs, semantic controls, keyboard navigation, visible focus, readable contrast, alt text, screen-reader friendly status/errors, meaningful loading/empty/error states and non-color-only status indicators.
- Confirm destructive actions; preserve entered values on recoverable errors; prevent double submits and show pending/results honestly.
- Use unambiguous date, time, guest-count and currency labels. No unnecessary notification center or complicated analytics.

## 5. Non-functional, security and privacy requirements

| Area | Requirement |
|---|---|
| Architecture | Next.js/TypeScript frontend, Node.js/Express/TypeScript modular monolith API, MongoDB Atlas/Mongoose; Vercel/Render and private GCS storage; no new architecture without approval |
| Identity | Google OIDC code flow, state/nonce/PKCE and stable Google subject; opaque revocable Mongo-backed sessions, Secure/HttpOnly cookies in production |
| Authorization | Independently check fresh membership and Admin role on every protected action; tenant-scoped queries/indexes and same-tenant relationship validation |
| Public capabilities | High-entropy invite/gallery/join tokens, hashed at rest, safe encrypted recovery only for explicitly shareable links; no raw token logging; expiring one-use organizer join |
| Browser safety | Exact trusted origin, CSRF protection for session mutations, safe output encoding, CSP/referrer policies, no third-party tracking on capability pages, same-origin API proxy verified |
| Validity | Strict request validation/allowlisted fields; do not use raw client query operators; enforce cross-record business rules atomically and prevent overposting |
| Media | Private bucket, short-lived scoped upload/read grants, validated type and size, immutable keys, verified content, safe finalization/cleanup; enforce both quotas atomically |
| Abuse | Route-specific rate limits, quota protections, bounded requests/pagination and public link abuse controls |
| Email | Resend only, manual max-20 batches, idempotence, provider quotas; no blind retry of uncertain deliveries; redact PII |
| Reliability | Transactions for invariant-critical database changes, explicit external-side-effect states, safe retry behavior, graceful provider failures and cleanup of abandoned intents |
| Operations | Separate dev/prod configuration and data, secrets outside Git, request IDs and sanitized logs; document availability/backup limitations and manual recovery |
| Cost | Target free tiers only; do not assume perpetual free operation. Verify provider quotas and sender setup before deployment; no paid services without approval. |

Password/reset/OTP are not implemented because Google-only supersedes the earlier PRD. The exact endpoint schemas, limits, enums, transaction guards and errors are in the companion API/database documents. User-facing quota amounts use decimal bytes: 1,000,000,000, 4,000,000,000 and 5,000,000 respectively.

## 6. Release verification

Release only when all approved MVP flows are implemented and verified against the versioned API contracts, or when the owner explicitly approves a documented release exception.

### 6.1 Functional acceptance

- [ ] Google sign-in, logout, session expiry, new/existing organizer routing.
- [ ] Atomic wedding creation; no double creation or joining a second wedding.
- [ ] Admin/Manager permissions; one-time links; revoke/remove/promote/demote; preserve last Admin.
- [ ] Dashboard totals and countdown for empty, populated, past and current weddings.
- [ ] Event CRUD and deletion relationship cleanup; task CRUD and reassignment.
- [ ] Guest CRUD; event selection; group RSVP yes/no/update/reset; capacity enforced under concurrent edits.
- [ ] Personalized link read and sharing; email batch handling including quota/invalid recipient/provider failures; WhatsApp share works independently.
- [ ] Actual-expense totals in paise, filters, vendor records and history-preserving deletion.
- [ ] Website preview, slug uniqueness, publish/unpublish, sanitized public projection, selected photos, map links.
- [ ] Gallery QR/share, guest view/upload without account, toggle upload, immediate private publication, valid deletion/download, both storage quotas.
- [ ] Wedding settings updates and cover reference changes.
- [ ] YouTube validation, enable/disable and offline/invalid stream fallback.

### 6.2 Security, resilience and deployment

- [ ] Cross-wedding read/write/association tests across all scoped resources.
- [ ] Manager cannot exercise Admin-only actions even by direct API request.
- [ ] OAuth state/nonce/PKCE, cookies, CSRF, logout, session expiry and fresh role enforcement tested.
- [ ] No private tokens, PII, provider secrets, session cookies or signed media grants in logs/public DTOs.
- [ ] Guessing/replay of capabilities, malformed IDs, unknown fields, injection and abuse tests.
- [ ] Concurrent invite redemption, last-Admin change, RSVP capacity and upload quota tests.
- [ ] Upload limit/format/content validation, retry finalization, cleanup and quota reconciliation after failures.
- [ ] Duplicate email key, partial/unknown result, quota exhaustion and recovery scenarios tested.
- [ ] Responsive and accessibility checks for organizer/public/guest views.
- [ ] Type-check, lint, automated test suite and production build pass.
- [ ] Vercel/Render same-origin routing, actual cookie forwarding and registered OAuth callback validated.
- [ ] MongoDB deployment supports required transactions; indexes, secret configuration and private GCS policy verified.
- [ ] Free-plan restrictions, quotas, backup/recovery and Resend sender-domain feasibility reviewed before public release.

## 7. Scope control and companion documents

| Document | Purpose |
|---|---|
| `systemdesignarchitecture.md` | Latest project decisions plus historical PDF reference transcription |
| `Make_My_Marriage_MongoDB_Schema_Design_v1.0.md` | Database entities, relationships, fields, indexes and invariants |
| `Make_My_Marriage_REST_API_Design_v1.0.md` | Endpoint semantics, authorization, validation and operational behavior |
| `Make_My_Marriage_OpenAPI_v1.0.md` | Human-readable original OpenAPI JSON in Markdown |
| `Make_My_Marriage_OpenAPI_v1.0.json` | Machine-readable OpenAPI 3.1 contract |

Keep unresolved choices explicit: final OAuth/session library integration compatible with approved schema, real deployment cookie/proxy behavior, sender-domain/cost feasibility, free GCS usage and storage availability, and any proposed technical bounds in the schema/API design. These are implementation questions, not permission to extend MVP scope.

Any contradiction with historical documents must be resolved in favor of the latest approved product and architecture decisions, with contract changes reviewed explicitly. No new service, framework, dependency, feature or folder layout should be inferred solely from a tutorial or earlier brainstorming.
