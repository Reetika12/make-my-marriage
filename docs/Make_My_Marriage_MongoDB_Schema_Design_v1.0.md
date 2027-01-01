# Make My Marriage
## MongoDB Database Schema Design

| Document control | Value |
|---|---|
| Version | 1.0 (proposed schema, ready for review) |
| Baseline | Approved 15-module MVP, updated Google-only authentication |
| Frontend / backend | Next.js / Node.js + Express.js (recommended), TypeScript |
| Database | MongoDB Atlas M0, Mongoose |
| Storage | Google Cloud Storage (GCS); 1 GB/wedding, 4 GB application-wide, 5 MB/image |
| Hosting | Vercel frontend, Render backend |
| Email | Resend, manual batches of up to 20; sending domain unresolved |

## 1. Scope and decisions

This document translates the approved MVP into database structures, business constraints, indexes and sample Mongoose schemas. It does not create or migrate an Atlas database. The Google-only authentication decision supersedes the application's previous signup/password/reset requirements. Google handles account recovery; guests remain unauthenticated. Other 14 business modules retain their approved scope. No budgets, event-level RSVP, albums, vendor marketplace, guest accounts or automated reminders are introduced.

Use one shared application database per environment, named make_my_marriage (production) and a distinct development database. Each wedding-scoped document includes an immutable weddingId. The root wedding's _id is the wedding identifier; identity, session and system-wide counter documents are not tenant-scoped. IDs are BSON ObjectId unless explicitly marked otherwise. The server obtains the authorized weddingId from membership or a validated guest capability, never trusting a client-provided weddingId.

Proposed implementation details (review before coding): store currency in paise; use Asia/Kolkata by default; use seven-day session/organizer invite lifetimes; use explicit calendar dates for wedding dates and due dates; store event instants as UTC; use 15-minute or less signed media permissions; apply bounded lengths and page sizes; preserve historical records during relationship deletion. The approved quotas use decimal bytes: 1 GB = 1,000,000,000 bytes, 4 GB = 4,000,000,000 bytes, 5 MB = 5,000,000 bytes.

## 2. Collection inventory and ownership

| Collection | Tenant scope | Purpose |
|---|---|---|
| users | Account | Google-authenticated organizers |
| sessions | Account | Revocable opaque sessions |
| weddings | Root | Couple, date/location, website/gallery/live settings |
| memberships | weddingId | One active wedding per user and role |
| organizerInvitations | weddingId | Expiring one-time organizer join links |
| events | weddingId | Ceremonies and schedule |
| tasks | weddingId | Checklist and assignment |
| guests | weddingId | Primary invitee, allowed count, invited event IDs, invitation, overall RSVP |
| expenses | weddingId | Actual expenditure, optional event/vendor |
| vendors | weddingId | Selected providers and agreed cost |
| photos | weddingId | Validated cover and gallery objects |
| uploadIntents | weddingId | Temporary upload permission, reservation, reconciliation |
| emailBatches | weddingId | Bounded per-recipient submission tracking |
| usageCounters | Global | Storage and daily/monthly email allocations |
| rateLimits | System | Expiring abuse-control buckets (tenant key when applicable) |

Use explicit collection names in Mongoose. Every business record has createdAt and updatedAt generated server-side (timestamps: true); auth and operational records have appropriate timestamps/expiration. Required fields are marked R, optional O, conditional C. Sensitive fields are excluded from ordinary Mongoose projections and never serialized by generic spread operations. All IDs and writable fields must be explicitly validated.

## 3. Entity relationship diagram

```mermaid
erDiagram
  USER ||--o{ SESSION : has
  USER ||--o| MEMBERSHIP : joins
  WEDDING ||--o{ MEMBERSHIP : manages
  WEDDING ||--o{ ORGANIZER_INVITATION : issues
  WEDDING ||--o{ EVENT : contains
  WEDDING ||--o{ TASK : contains
  WEDDING ||--o{ GUEST : invites
  WEDDING ||--o{ EXPENSE : records
  WEDDING ||--o{ VENDOR : books
  WEDDING ||--o{ PHOTO : contains
  WEDDING ||--o{ UPLOAD_INTENT : reserves
  WEDDING ||--o{ EMAIL_BATCH : submits
  MEMBERSHIP o|--o{ TASK : assigned
  EVENT o|--o{ TASK : relates
  EVENT o{--o{ GUEST : "guest.eventIds"
  EVENT o{--o{ VENDOR : "vendor.eventIds"
  EVENT o|--o{ EXPENSE : relates
  VENDOR o|--o{ EXPENSE : relates
  GUEST ||--|| RSVP : embeds
  WEDDING ||--|| WEBSITE_SETTINGS : embeds
  WEDDING ||--|| GALLERY_SETTINGS : embeds
  WEDDING ||--|| LIVESTREAM_SETTINGS : embeds
```

RSVP and settings above are embedded subdocuments, not independently persisted collections. QR code is generated from the gallery URL on demand. The event-to-guest and event-to-vendor relationships use eventIds arrays (bounded, deduplicated) instead of join collections. Never embed every guest, task or photo in a single wedding record.

## 4. Field-level definitions

### 4.1 users

| Field | Type | R/O | Rules |
|---|---|---|---|
| _id | ObjectId | R | Internal account identity |
| googleSub | String | R | Unique stable Google subject; not email |
| name | String | R | Display name, trim, bounded |
| email | String | R | Valid provider-returned email; not identity key |
| avatarUrl | String | O | Validated Google profile URL, not a gallery object |
| lastLoginAt | Date | R | Server time |
| createdAt, updatedAt | Date | R | Timestamps |

Verify Google token signature, issuer, audience, expiry and OAuth state/nonce/PKCE as appropriate on backend; link by verified Google sub only. Email may change, so update profile but not internal identity. No password or password-reset fields; no Google access/refresh tokens unless a later authorized Google API use case requires them. Google recommends sub rather than email for stable identification ([Google OpenID Connect][google]).

Illustrative document:

```javascript
{
  _id: ObjectId("65a100000000000000000001"),
  googleSub: "google-sub-example",
  name: "Ritika Singh",
  email: "organizer@example.com",
  lastLoginAt: ISODate("2027-01-05T05:00:00Z")
}
```

### 4.2 sessions

| Field | Type | R/O | Rules |
|---|---|---|---|
| userId | ObjectId ref users | R | Account owner |
| tokenHash | String | R | Unique digest of cryptographically random opaque session token |
| expiresAt | Date | R | Proposed 7 days; check on every request |
| createdAt | Date | R | Server timestamp |
| lastSeenAt | Date | O | Only update at bounded interval if needed |

Browser receives only Secure, HttpOnly opaque cookie. Logout deletes/revokes session. Resolve membership afresh on protected requests so role changes/removal take effect. Prefer same-origin API proxy/rewrite from Vercel to Render with tested cookie forwarding and CSRF protection; do not assume cross-site cookies work. OAuth transient state may be held by the selected auth library in protected, expiring state storage; add a technical collection only if the final integration needs it.

### 4.3 weddings

| Field | Type | R/O | Rules |
|---|---|---|---|
| _id | ObjectId | R | Tenant ID |
| brideName, groomName | String | R | Non-empty bounded text |
| title | String | R | Wedding name |
| weddingDate | String | R | Valid calendar date YYYY-MM-DD, wedding-local |
| city, location | String | R | City and main location |
| description | String | O | Reused as website welcome message |
| timezone | String | R | Default Asia/Kolkata |
| currency | String enum | R | INR in MVP |
| coverPhotoId | ObjectId ref photos | O | Same wedding, kind COVER, READY |
| createdByUserId | ObjectId ref users | R | Historical creator, not sole authorization |
| adminCount | Number integer | R | At least one; service-managed invariant |
| membershipVersion | Number integer | R | Shared concurrency guard for membership operations |
| relationshipVersion | Number integer | R | Shared guard for relationship-sensitive mutations |
| website.slug | String | R | Normalized unique slug; reserved names rejected |
| website.isPublished | Boolean | R | Default false |
| website.selectedPhotoIds | ObjectId[] | R | Default []; bounded, same-wedding READY photos |
| gallery.tokenHash | String | R | Unique digest of random gallery capability |
| gallery.encryptedToken | String | R | Recoverable encrypted token for organizer link/QR |
| gallery.guestUploadsEnabled | Boolean | R | Default false |
| gallery.usedBytes | Number integer | R | Confirmed retained files; includes covers |
| gallery.reservedBytes | Number integer | R | In-flight storage allocations |
| gallery.storageLimitBytes | Number integer | R | 1,000,000,000 |
| livestream.enabled | Boolean | R | Default false |
| livestream.eventId | ObjectId ref events | C | Required when enabled; same wedding |
| livestream.youtubeVideoId | String | C | Validated YouTube identifier; required when enabled |
| createdAt, updatedAt | Date | R | Timestamps |

Use a generated unique slug initially; user may customize it. Website resources are public only after publication. Do not expose gallery capability or private contact data in public website output. Selected public photos are explicitly chosen; issue read permission for those only. No automatically published guest photos on the public website: immediate guest publication applies to the private gallery only. One configured livestream is the MVP assumption; multiple per-event streams would require a later explicit choice.

Example:

```javascript
{
  _id: ObjectId("65a100000000000000000010"),
  brideName: "Ritika", groomName: "Rahul",
  title: "Ritika & Rahul's Wedding",
  weddingDate: "2027-02-14", city: "Bengaluru",
  location: "Grand Ballroom", description: "Join our celebration",
  timezone: "Asia/Kolkata", currency: "INR",
  coverPhotoId: null,
  adminCount: 1, membershipVersion: 0, relationshipVersion: 0,
  website: { slug: "ritika-rahul", isPublished: false, selectedPhotoIds: [] },
  gallery: {
    tokenHash: "<digest>", encryptedToken: "<ciphertext>",
    guestUploadsEnabled: false, usedBytes: 0, reservedBytes: 0,
    storageLimitBytes: 1000000000
  },
  livestream: { enabled: false, eventId: null, youtubeVideoId: null }
}
```

### 4.4 memberships

| Field | Type | R/O | Rules |
|---|---|---|---|
| weddingId | ObjectId ref weddings | R | Immutable |
| userId | ObjectId ref users | R | Globally unique across active memberships |
| role | String enum | R | ADMIN / MANAGER |
| joinedAt | Date | R | Server time |
| createdAt, updatedAt | Date | R | Timestamps |

Do not duplicate membership role or weddingId in users or sessions as an authority. First creator automatically ADMIN. A user may have zero memberships during onboarding, never two. Only admins invite, remove, promote and demote. Removing a membership revokes access immediately; existing tasks become unassigned. Hard-delete membership after safe cleanup; removal does not delete user account or wedding data.

### 4.5 organizerInvitations

| Field | Type | R/O | Rules |
|---|---|---|---|
| weddingId | ObjectId | R | Tenant |
| tokenHash | String | R | Unique digest; raw token returned once for sharing |
| invitedEmail | String | O | Delivery address, not authority to join |
| role | Enum | R | Assigned ADMIN or MANAGER (default MANAGER) |
| invitedByUserId | ObjectId ref users | R | Active wedding admin at issue time |
| expiresAt | Date | R | Proposed 7 days |
| consumedAt | Date | O | Single-use marker |
| consumedByUserId | ObjectId | O | Set atomically on join |
| revokedAt | Date | O | Optional backend safety invalidation |
| createdAt, updatedAt | Date | R | Timestamps |

Recipient signs in with Google, then redeems a valid token. No separate email ownership verification required. A transferred unused link can be redeemed by another logged-in person; admin should share privately. Token issue/role are server-authorized. If inviting admin is removed, revoke their outstanding invitations as a proposed safe default. TTL cleanup after expiration is optional; expiry and consumption are always checked explicitly.

### 4.6 events

| Field | Type | R/O | Rules |
|---|---|---|---|
| weddingId | ObjectId | R | Tenant |
| type | Enum | R | ENGAGEMENT, ROKA, MEHENDI, HALDI, SANGEET, COCKTAIL, WEDDING, RECEPTION, CUSTOM |
| name | String | R | Predefined or custom name |
| startAt | Date | R | UTC instant derived from wedding-local date and time |
| endAt | Date | O | Later than startAt; explicitly supply next date for overnight event |
| venue | String | R | Venue name |
| address | String | O | Used for map link |
| description | String | O | Plain text |
| createdAt, updatedAt | Date | R | Timestamps |

No fixed business limit on number of events; operational bounds on association writes and list pagination apply. Overlapping events are allowed. Event cards and guest invitations read current event data, not duplicated schedule snapshots.

### 4.7 tasks

| Field | Type | R/O | Rules |
|---|---|---|---|
| weddingId | ObjectId | R | Tenant |
| title | String | R | Non-empty |
| description | String | O | Plain text |
| dueDate | String | R | Local date YYYY-MM-DD |
| status | Enum | R | TODO / IN_PROGRESS / COMPLETED; default TODO |
| priority | Enum | R | LOW / MEDIUM / HIGH; default MEDIUM |
| assignedMembershipId | ObjectId ref memberships | O | Same-wedding active membership |
| eventId | ObjectId ref events | O | Same wedding |
| createdAt, updatedAt | Date | R | Timestamps |

Tasks can be reopened. No subtasks, dependencies, shopping module or approvals. When an organizer is removed, set assignment null. When an event is deleted, set eventId null; retain task.

### 4.8 guests

The guest is a primary invitee, not a platform user. A single document contains the invitation and one overall RSVP.

| Field | Type | R/O | Rules |
|---|---|---|---|
| weddingId | ObjectId | R | Tenant |
| name | String | R | Primary invitee name |
| email | String | O | Normalize and validate if present; duplicates allowed |
| phone | String | O | Validate/normalize if present; never Number |
| allowedCount | Number integer | R | >= 1, includes primary invitee; proposed operational cap configurable |
| eventIds | ObjectId[] refs events | R | Default []; unique values; same wedding |
| notes | String | O | Organizer-only |
| invitation.tokenHash | String | R | Unique digest of random personalized access token |
| invitation.encryptedToken | String | R | Encrypted recoverable token for preview, copying and resend |
| rsvp.status | Enum | R | PENDING / ATTENDING / NOT_ATTENDING; default PENDING |
| rsvp.attendingCount | Number integer or null | C | PENDING=null; ATTENDING 1..allowedCount; NOT_ATTENDING=0 |
| rsvp.respondedAt | Date | C | Null when pending; set on accepted response |
| createdAt, updatedAt | Date | R | Timestamps |

Example:
```javascript
{
  _id: ObjectId("65a100000000000000000030"),
  weddingId: ObjectId("65a100000000000000000010"),
  name: "Rajesh Sharma",
  email: "rajesh@example.com",
  phone: "+919000000000",
  allowedCount: 4,
  eventIds: [
    ObjectId("65a100000000000000000021"),
    ObjectId("65a100000000000000000022")
  ],
  invitation: { tokenHash: "<digest>", encryptedToken: "<ciphertext>" },
  rsvp: { status: "ATTENDING", attendingCount: 3,
          respondedAt: ISODate("2027-02-01T10:00:00Z") }
}
```

Personal invitation displays only assigned events and minimal guest details, never phone, email or notes. Guest may update overall RSVP, not separate events. A guest with zero assigned events may remain in directory but sending invitation is blocked. If all events are removed after sending, present no-events state and preserve historical response; block new RSVP until association is restored. Reject lowering allowedCount below current confirmed attendance until RSVP is corrected. Deleting guest invalidates their invitation. Duplicate names and shared family contact details are permitted.

### 4.9 expenses

| Field | Type | R/O | Rules |
|---|---|---|---|
| weddingId | ObjectId | R | Tenant |
| title | String | R | Expense name |
| amountPaise | Number integer | R | Positive, safe integer within configured bound |
| expenseDate | String | R | YYYY-MM-DD |
| category | Enum | R | VENUE, CATERING, PHOTOGRAPHY, DECORATION, CLOTHING, JEWELRY, ENTERTAINMENT, TRAVEL, GIFTS, INVITATIONS, MISCELLANEOUS |
| eventId | ObjectId ref events | O | Same wedding |
| vendorId | ObjectId ref vendors | O | Same wedding |
| notes | String | O | Plain text |
| createdAt, updatedAt | Date | R | Timestamps |

Example: ₹25,000.50 is stored as 2500050 paise. Parse decimal input to integer minor units exactly; never sum floating-point rupee values. Bound individual amount and aggregate safe-integer range or use Decimal128 if caps change. No planned budget, payment schedule or accounting ledger.

### 4.10 vendors

| Field | Type | R/O | Rules |
|---|---|---|---|
| weddingId | ObjectId | R | Tenant |
| name | String | R | Provider name |
| category | String enum | R | Examples PHOTOGRAPHY, CATERING, DECORATION, VENUE, ENTERTAINMENT, MAKEUP, MISCELLANEOUS; final categories configurable at code level |
| phone | String | O | Normalize when present |
| email | String | O | Validate when present |
| agreedCostPaise | Number integer | O | Nonnegative safe integer; unknown=null |
| eventIds | ObjectId[] refs events | R | Unique IDs, same wedding |
| notes | String | O | Service details |
| createdAt, updatedAt | Date | R | Timestamps |

Only selected/booked vendors. Agreed cost is not actual spend, never auto-create an expense. Vendor deletion unlinks historical expenses without subtracting or deleting them.

### 4.11 photos

| Field | Type | R/O | Rules |
|---|---|---|---|
| weddingId | ObjectId | R | Tenant |
| kind | Enum | R | COVER / GALLERY |
| bucket | String | R | Configured private GCS bucket |
| objectKey | String | R | Server-generated unique immutable path |
| objectGeneration | String | R | GCS generation; store as string to avoid precision loss |
| sizeBytes | Number integer | R | 1..5,000,000 actual verified bytes |
| contentType | Enum | R | image/jpeg, image/png, image/webp (proposed) |
| originalFileName | String | O | Sanitized filename; not used as storage path |
| uploadedByType | Enum | R | ORGANIZER / GUEST |
| uploadedByUserId | ObjectId ref users | C | Required organizer, null for guest |
| state | Enum | R | READY / DELETING |
| createdAt, updatedAt | Date | R | Timestamps |

Example objectKey: weddings/<weddingId>/gallery/<random-photo-id>.jpg. Do not persist public URLs, signed URLs, image Base64, image blobs or guest account records. Signed download URLs are generated on request after authorization. No thumbnails, albums, moderation status or image transformation pipeline. READY means validated and immediately visible in private gallery. Public site only exposes explicitly selected READY photos. A cover replacement updates pointer; previously retained objects can be removed through explicit organizer action; no automatic retention deletion of published photographs.

### 4.12 uploadIntents

| Field | Type | R/O | Rules |
|---|---|---|---|
| weddingId | ObjectId | R | Tenant |
| requestId | String | R | Idempotency key bound to actor and request payload |
| kind | Enum | R | COVER / GALLERY; guests only GALLERY |
| stagingKey | String | R | Unique server-generated temporary key |
| finalObjectKey | String | R | Unique server-generated immutable final key |
| reservedBytes | Number integer | R | Reserved bytes including temporary-copy headroom if needed |
| expectedBytes | Number integer | R | 1..5,000,000 |
| contentType | Enum | R | Supported image format |
| actorType | Enum | R | ORGANIZER / GUEST |
| actorUserId | ObjectId | C | Present for organizer |
| actorCapabilityHash | String | C | Binds guest intent to authorized gallery capability |
| state | Enum | R | RESERVED / FINALIZING / COMPLETED / EXPIRED / FAILED |
| expiresAt | Date | R | Upload permission expiry (proposed 10 minutes) |
| photoId | ObjectId | O | Result for idempotent completion |
| objectGeneration | String | O | Validated staged object generation |
| releasedAt | Date | O | Prevent double-release |
| finalizationLeaseUntil | Date | O | Bounded claim for reconciliation |
| createdAt, updatedAt | Date | R | Timestamps |

Require valid authorization at initialization and completion; guest uploads must still be enabled at completion. Never TTL-delete an active/unreconciled upload intent, otherwise reservation can leak. Terminal intents may expire after safe cleanup. See §7 for workflow.

### 4.13 emailBatches

| Field | Type | R/O | Rules |
|---|---|---|---|
| weddingId | ObjectId | R | Tenant |
| requestId | String | R | Client idempotency key, scoped by wedding |
| requestDigest | String | R | Hash of immutable send payload/recipient set |
| requestedByUserId | ObjectId | R | Authorized organizer |
| kind | Enum | R | GUEST_INVITATION / ORGANIZER_INVITATION |
| status | Enum | R | PENDING / SUBMITTING / COMPLETED / PARTIAL / FAILED / UNKNOWN |
| recipients | Embedded array | R | 1–20 entries; one organizer invite per request |
| recipients[].guestId | ObjectId | C | For guest invitation |
| recipients[].organizerInvitationId | ObjectId | C | For organizer invite |
| recipients[].status | Enum | R | RESERVED / ACCEPTED / FAILED / UNKNOWN |
| recipients[].providerMessageId | String | O | Resend returned ID when accepted |
| recipients[].errorCode | String | O | Safe bounded error classification |
| recipients[].updatedAt | Date | R | Server timestamp |
| createdAt, updatedAt | Date | R | Timestamps |

No full message body, raw URL token or provider credentials in history. ACCEPTED is provider submission, not delivered. Store enough batch data to safely reconcile retries; if exact payload reconstruction is necessary, encrypt a bounded immutable snapshot, never log it. Manual send only; no persistent worker. Suppress retry of accepted recipients. Ambiguous timeout remains UNKNOWN and consumes reserved quota until reconciled; use provider idempotency keys and do not blindly resend after the provider's deduplication window.

### 4.14 usageCounters

Global system-managed documents, not one per tenant.

| Field | Type | R/O | Rules |
|---|---|---|---|
| key | String | R | Unique predictable bookkeeping key |
| kind | Enum | R | STORAGE / EMAIL_DAY / EMAIL_MONTH |
| used | Number integer | R | Confirmed bytes or email attempts/acceptances, according to counter kind |
| reserved | Number integer | R | In-flight bytes or submissions |
| limit | Number integer | R | Server-controlled quota |
| windowStart, windowEnd | Date | C | Required for email windows |
| guestUsed, guestReserved | Number integer | C | Guest-only quota split for email |
| guestLimit | Number integer | C | Proposed guest share of total |
| createdAt, updatedAt | Date | R | Timestamps |

Examples: STORAGE_GLOBAL limit=4000000000; EMAIL_DAY:2027-02-01 limit=100; EMAIL_MONTH:2027-02 limit=3000. Use provider-aligned quota windows, verify account's reset rules. Proposed reserve of 20/day and 600/month for organizer invitations leaves 80/day and 2400/month for guest invites; adjust if provider quotas change. Use transactionally reserved counts to avoid races across weddings; don't release uncertain submissions. No TTL for global storage counter. Purge historical email windows only after reconciliation/retention.

### 4.15 rateLimits

| Field | Type | R/O | Rules |
|---|---|---|---|
| key | String | R | Unique digest of bounded route, actor/IP and window identifier |
| scope | Enum | R | SIGN_IN / PUBLIC_INVITE / RSVP / GALLERY / UPLOAD / EMAIL |
| weddingId | ObjectId | O | Present for wedding-specific limiter, omitted for global/IP-only |
| count | Number integer | R | Atomic increments |
| expiresAt | Date | R | Window end, TTL cleanup |
| createdAt, updatedAt | Date | R | Timestamps |

Rate limits are independent from storage and email quotas. IP is supplementary; use actor, token and global route limits. Avoid unbounded keys for invalid tokens and do not store raw IPs/tokens in logs unnecessarily.

## 5. Index design

The following indexes are a starting point; measure query plans and free-tier storage before adding more. All collections have default _id index. Unique constraints are actual database indexes, not just Mongoose validation ([MongoDB unique indexes][unique]).

| Collection | Proposed indexes | Purpose |
|---|---|---|
| users | unique {googleSub:1} | One account per Google subject |
| sessions | unique {tokenHash:1}; {userId:1}; TTL {expiresAt:1}, expireAfterSeconds:0 | Auth, revocation, expiration |
| weddings | unique {"website.slug":1}; unique {"gallery.tokenHash":1} | Public website / gallery lookup |
| memberships | unique {userId:1}; {weddingId:1,role:1} | One wedding per account, roster and admin checks |
| organizerInvitations | unique {tokenHash:1}; {weddingId:1,expiresAt:1} | Join link lookup and invitation queries |
| events | {weddingId:1,startAt:1,_id:1} | Upcoming events / cursor pagination |
| tasks | {weddingId:1,status:1,dueDate:1,_id:1}; {weddingId:1,assignedMembershipId:1} | Status and assignee filters |
| guests | unique {"invitation.tokenHash":1}; {weddingId:1,"rsvp.status":1,_id:1}; {weddingId:1,name:1,_id:1} | Invitation, RSVP, guest lists |
| expenses | {weddingId:1,expenseDate:-1,_id:-1} | Expense listing and tenant aggregate |
| vendors | {weddingId:1,category:1,_id:1} | Filter by category |
| photos | unique {objectKey:1}; {weddingId:1,kind:1,state:1,createdAt:-1,_id:-1} | Gallery pagination, object uniqueness |
| uploadIntents | unique {weddingId:1,requestId:1}; unique {stagingKey:1}; unique {finalObjectKey:1}; {state:1,expiresAt:1} | Idempotent uploads, cleanup |
| emailBatches | unique {weddingId:1,requestId:1}; {weddingId:1,createdAt:-1} | Idempotent batches / history |
| usageCounters | unique {key:1} | Global atomic counters |
| rateLimits | unique {key:1}; TTL {expiresAt:1}, expireAfterSeconds:0 | Rate limit / cleanup |

Secondary association indexes (guest.eventIds, vendor.eventIds, expense.eventId/vendorId, task.eventId) can be added after measurement. Establish appropriate collation or normalized search fields; don't assume case-insensitive regex uses the name index efficiently. Cursor pagination uses indexed sort field plus _id as tie-breaker. MongoDB TTL deletion is asynchronous; auth/invite checks must still compare expiresAt to server time ([TTL docs][ttl]).


## 6. Data integrity and authorization

### 6.1 Tenant isolation

All organizer requests authenticate the user, resolve the membership by userId, and derive weddingId and current role from it. For each tenant-owned record, every find/update/delete includes both _id and weddingId; list and aggregation pipelines always begin with weddingId. Guest invitation/gallery tokens are resolved to one guest/wedding then restricted to the relevant operation. Server-generated authorization context is not a client field. Do not pass raw req.body/filter to MongoDB. Validate IDs, enumerate allowed mutable fields, use explicit projections, reject attempts to modify weddingId, role or quota. For aggregates and populate, constrain joined records by weddingId as well. Mongoose ref does not establish row-level permissions or a foreign key.

Use single shared system guard only for relationship-changing writes when required. Validate all relationship IDs against current same-wedding records. Manager permissions are broad but organizer administration requires Admin. Portal/session/website response projections exclude raw tokens and auth internals; private responses are no-store. Generate invitation/gallery capability tokens using cryptographically secure 32-byte randomness, store a lookup hash, encrypt the recoverable copy with an application-managed secret where copying is necessary. Organizer join token can be one-time returned without retaining plaintext. Use encryption key versioning, avoid logging URLs with tokens.

### 6.2 Critical database transactions

| Operation | Transaction boundary / invariant |
|---|---|
| Create wedding | Insert wedding + initial membership atomically; unique memberships.userId prevents two simultaneous creations. |
| Accept organizer invite | Guard target wedding; validate active token, expiry, role; insert membership and mark invitation consumed in the same transaction. Unique userId rejects already-member accounts. |
| Change organizer roles | Guard wedding by updating membershipVersion in transaction, adjust adminCount only for admin transitions, check >=1; update role. Validate acting admin inside transaction. |
| Remove organizer | Guard wedding, ensure last admin remains, unassign linked tasks, revoke outstanding invites from removed admin, remove membership and update count. Auth session may remain but cannot access wedding. |
| Assign guests / vendors / tasks / expenses | Validate same-wedding references and coordinate related create/edit/delete with guarded relationshipVersion write when appropriate. |
| Delete event / vendor | Preserve nondependent historical records; clean references and reset matching livestream; guard against simultaneous new links. |
| Delete guest | Remove guest; its embedded RSVP and invitation disappear, email historical status remains. |
| RSVP | Single-document atomic conditional update of current guest/allowedCount; see example. |
| Upload reservation | Atomic wedding + global reservation and intent creation. Completion/release exactly once. |
| Email batch | Reserve global daily + monthly quota and persist batch atomically; call provider outside DB transaction. |

Use a common mutable guard to prevent write skew when two admins try to demote/remove one another. A standalone read-count then write to two membership records is insufficient. Retry bounded transient conflicts using transactions; recheck state after retry. MongoDB documents explain transaction write conflicts and stale reads ([transaction considerations][transactions]). Keep transactions small and never call GCS or Resend inside a retriable DB transaction. Test transactions on selected Atlas M0 and development replica set. Applying index/validation migrations is separate from live user requests.

### 6.3 RSVP validation example

For guest allowedCount=4:
- Pending => attendingCount=null.
- Attending 3 => valid.
- Attending 5 => rejected.
- Declined => attendingCount=0.
- Repeated RSVP replaces current response.
- Decreasing allowedCount from 4 to 2 while confirmed attendance is 3 => rejected.

Server validates payload enum and integer types. For ATTENDING, perform findOneAndUpdate with weddingId, guest identity and allowedCount {$gte: count} plus an event association check; set status/count/respondedAt together. A concurrent organizer edit that lowers allowedCount must itself filter against the current attendingCount (or use shared transaction guard as applicable). Public submissions cannot assign events or change allowedCount. Query update validators alone do not guarantee cross-field invariants.

### 6.4 Referential deletion rules

| Deleted record | Preserve / change |
|---|---|
| Organizer | User account; tasks retained with assignedMembershipId=null |
| Event | Guest/vendor eventIds remove ID; tasks/expenses eventId=null; disable and clear matching livestream |
| Guest | Delete only own guest record and embedded invitation/RSVP |
| Vendor | Expenses retained; vendorId=null |
| Photo | Remove cover pointer and selectedPhotoIds; mark DELETING, stop issuing new read links, delete exact object generation, then release quota and remove metadata |
| Wedding | No wedding-delete feature specified in PRD; do not expose cascade endpoint in V1 |

A signed read URL issued before deletion remains usable until expiration unless GCS object deletion succeeds first. Use short-lived URLs. Do not treat no automatic photo deletion as permission to leave abandoned temporary uploads; those are staging objects, not published memories.

## 7. Gallery and storage design

Use 1,000,000,000-byte quota per wedding, 4,000,000,000 application-wide quota, up to 5,000,000 bytes per image, including original images and covers. Account for confirmed bytes plus reservations and any temporarily duplicated object bytes. Retention is indefinite for published photographs unless an authorized organizer deletes them. Quota reservations are enforced before issuing upload permissions; don't rely solely on frontend file validation or file count.

```mermaid
sequenceDiagram
  participant B as Browser
  participant A as Node API
  participant M as MongoDB
  participant G as Private GCS bucket
  B->>A: Request upload (size, MIME, requestId)
  A->>A: Validate session or gallery token + upload enabled
  A->>M: Transaction reserve wedding + global bytes, create intent
  A-->>B: Expiring constrained upload permission
  B->>G: Direct upload to staging object
  B->>A: Complete intent
  A->>G: Verify object generation, actual bytes, content and type
  A->>G: Promote validated generation to immutable final key
  A->>M: Transaction publish READY photo and settle counters
  A-->>B: Photo metadata + authorized read access
```

Implementation detail: prefer a constrained upload that enforces declared length and maximum size at GCS (e.g., signed policy form with precise object key and content-length range, or a tested signed request with equivalent size protections). Validate actual bytes and image signatures/dimensions; use bounded inspection, not image resizing. Do not accept arbitrary filenames/keys or only client-declared MIME. Verify staged generation and promote only that exact generation to a server-owned final key (create-only generation precondition), ensuring reuse of an upload credential cannot overwrite a published photo. Google documents POST policy forms and generation preconditions ([upload forms][gcs-forms], [preconditions][gcs-preconditions]). If direct size constraints cannot be safely verified, fall back to a bounded backend streaming upload or disable upload until fixed. POST policy upload must not be described as a signed PUT URL; both are short-lived upload authorization alternatives.

Release temporary reservation only after known cleanup/expiry, with a margin for late requests until permission expires. If staging + final coexist, reserve sufficient headroom and reconcile; allow no repeated byte credit. Reconcile abandoned intents at bounded intervals opportunistically during gallery operations and through an internal maintenance command. No background media-processing service. If an API crashes between GCS copy and MongoDB commit, use the persisted intent/final key/generation to verify and retry or remove orphan object; never publish duplicate metadata. When deleting a photo, remove from visible projections first, delete exact GCS generation, then transactionally decrement counters only once after confirmed deletion.

The application-wide limit is an application safeguard, not a provider billing cap. GCS soft-deleted versions, noncurrent versions, untracked uploads, requests, egress and retained temporary objects may incur costs. Configure and verify bucket retention/versioning policies deliberately; do not turn on optional paid services automatically. GCS's 5 GB-month free storage depends on eligible US regions and other limits ([GCS pricing][gcs-pricing]); verify billing and account eligibility before opening public uploads. With four full 1 GB weddings, no additional upload capacity remains. No automatic deletion to free published photos; explain quota exhaustion and allow authorized manual removal.

## 8. Email submissions

Use Resend if a verified sending domain becomes available, no separate worker or queue. Free plan quota at research date: 100/day, 3,000/month ([Resend pricing][resend]); production domain remains unresolved. If no suitable sending domain exists, link copying and WhatsApp sharing still work, but transactional email delivery is an MVP integration blocker.

1. Organizer selects up to 20 unique same-wedding guests with valid email and nonempty eventIds.
2. Backend validates authorization and requestId. Reserve enough global day/month and guest allocation in one transaction with batch record. Organizer invitations use one email per batch when email is chosen.
3. Submit outside transaction using Resend batch/idempotency key if configured. Personalize each recipient; never share others' details.
4. Persist ACCEPTED, FAILED or UNKNOWN per recipient. Only release clearly unsent quota; uncertain submission counts against cap until reconciliation.
5. Organizer may retry explicitly failed recipients with a new request ID and appropriate idempotency key; replay original unchanged request returns original state. No automatic next-day scheduling.
6. Send remaining guests via WhatsApp prefilled link or manual copy when quota exhausted.

Proposed app quotas: 80 guest emails/day + 20 reserved for organizer invitations; 2,400/month guests + 600 reserved, both bounded by total provider allowance. Not separate allocations per wedding. No password-reset mail with Google-only authentication.

## 9. Dashboard queries (no dashboard collection)

Calculate persisted summaries on demand scoped to authorized weddingId. Use countDocuments or small aggregation pipelines; combine queries sensibly and benchmark M0.

| Dashboard metric | Calculation |
|---|---|
| Wedding countdown | Wedding-local calendar date minus current local date; show wedding day / past state |
| Total events | Count events in wedding |
| Total tasks | Count tasks in wedding |
| Tasks completed | Count status=COMPLETED |
| Invited groups | Count guests with nonempty eventIds |
| Invited people | Sum allowedCount for invited groups |
| RSVP responses | Count ATTENDING + NOT_ATTENDING for all invitations, clearly label historical response if no events remain |
| Confirmed attendees | Sum attendingCount for ATTENDING |
| Total expenses | Sum amountPaise, convert to display rupees |
| Total vendors | Count My Vendors records |
| Upcoming events | startAt >= now; sort startAt, then _id |
| Upcoming tasks | Incomplete, dueDate sorted; label overdue separately if displayed |

Category-wise and event-wise amount sums come from expenses (unassociated expenses remain part of total). Vendor agreed cost is never automatically included.

Example:

```typescript
const weddingId = actor.weddingId; // established on server
const summary = await Expense.aggregate([
  { $match: { weddingId } },
  {
    $group: {
      _id: "$category",
      totalPaise: { $sum: "$amountPaise" },
    },
  },
]);
```

Mongoose aggregation often requires explicit casting of identifier values; authorized actor.weddingId should already be ObjectId. Use pagination (default 25 records, proposed max 100, gallery 24); no shared cache for private tenant data.

## 10. Illustrative TypeScript + Mongoose definitions

These are schema templates for design review, not tested application code or a standalone application. Service-layer and transaction enforcement above remains required.

```typescript
import { Schema, model, Types } from "mongoose";

const ObjectId = Schema.Types.ObjectId;
const tenantId = {
  type: ObjectId,
  ref: "Wedding",
  required: true,
  immutable: true,
};
const integer = {
  validator: Number.isSafeInteger,
  message: "Must be a safe integer",
};

const membershipSchema = new Schema({
  weddingId: tenantId,
  userId: {
    type: ObjectId, ref: "User", required: true, immutable: true,
  },
  role: {
    type: String, enum: ["ADMIN", "MANAGER"], required: true,
    default: "MANAGER",
  },
  joinedAt: { type: Date, required: true, default: Date.now },
}, { timestamps: true, collection: "memberships" });

membershipSchema.index({ userId: 1 }, { unique: true });
membershipSchema.index({ weddingId: 1, role: 1 });

export const Membership = model("Membership", membershipSchema);

const rsvpSchema = new Schema({
  status: {
    type: String,
    enum: ["PENDING", "ATTENDING", "NOT_ATTENDING"],
    required: true, default: "PENDING",
  },
  attendingCount: { type: Number, default: null, min: 0 },
  respondedAt: { type: Date, default: null },
}, { _id: false });

const invitationSchema = new Schema({
  tokenHash: { type: String, required: true, select: false },
  encryptedToken: { type: String, required: true, select: false },
}, { _id: false });

const guestSchema = new Schema({
  weddingId: tenantId,
  name: { type: String, trim: true, required: true, maxlength: 200 },
  email: { type: String, trim: true, lowercase: true, maxlength: 254 },
  phone: { type: String, trim: true, maxlength: 32 },
  allowedCount: {
    type: Number, required: true, min: 1, validate: integer,
  },
  eventIds: {
    type: [{ type: ObjectId, ref: "Event" }], default: [],
  },
  rsvp: { type: rsvpSchema, default: () => ({}) },
  invitation: { type: invitationSchema, required: true },
  notes: { type: String, maxlength: 2000 },
}, { timestamps: true, collection: "guests" });

guestSchema.index({ "invitation.tokenHash": 1 }, { unique: true });
guestSchema.index({ weddingId: 1, "rsvp.status": 1, _id: 1 });
guestSchema.index({ weddingId: 1, name: 1, _id: 1 });

export const Guest = model("Guest", guestSchema);

type Actor = { userId: Types.ObjectId; weddingId: Types.ObjectId;
               role: "ADMIN" | "MANAGER" };

async function getGuest(actor: Actor, guestId: Types.ObjectId) {
  return Guest.findOne({
    _id: guestId,
    weddingId: actor.weddingId,
  }).select("name email phone allowedCount eventIds rsvp notes").lean();
}

async function saveAttendingRsvp(
  weddingId: Types.ObjectId,
  guestId: Types.ObjectId,
  count: number,
) {
  // Called only AFTER the invitation capability resolves to this exact
  // wedding and guest. Validate inputs and rate-limit the route separately.
  if (!Number.isSafeInteger(count) || count < 1) {
    throw new Error("Invalid attendance count");
  }
  const guest = await Guest.findOneAndUpdate(
    {
      _id: guestId,
      weddingId,
      allowedCount: { $gte: count },
      "eventIds.0": { $exists: true },
    },
    {
      $set: {
        "rsvp.status": "ATTENDING",
        "rsvp.attendingCount": count,
        "rsvp.respondedAt": new Date(),
      },
    },
    { new: true, runValidators: true },
  ).select("rsvp").lean();

  if (!guest) {
    // Controller maps invalid capacity or inaccessible invitation safely.
    throw new Error("RSVP unavailable or exceeds guest allowance");
  }
  return guest;
}
```

Implement service validation for decline/pending, unique event arrays, valid calendar dates, Google identity, encrypted/hashed tokens, membership and last-admin constraints. Use application-level strict request schemas, Mongoose types, required/enum/bounds and optionally collection validators for high-risk shapes. The illustrative templates do not implement the full schema or token/auth service.

## 11. Infrastructure and data lifecycle

- Create one Atlas M0 per selected account/project as eligible, with isolated DEV and PROD data and least-privilege credentials. Use local replica set for transactions in DEV; preview must not mutate production data. Pin Node/Mongoose versions and use one reusable MongoDB connection per Render process.
- Use explicit index migration scripts; build unique indexes before accepting traffic. Keep schema evolution forward-compatible and idempotent; snapshot/export before risky changes. Don't drop old data without permission.
- Keep binary media in GCS. Atlas M0 capacity is small and includes indexes; monitor documents and index growth. Do not accumulate unbounded logs or raw emails. Archive/prune transient operational metadata only when reconciled; permanent wedding records and published photos are retained.
- Initial pilot capacity proposals: test 20 organizers, 30 events, 2,000 guest records, 500 tasks, 1,000 expenses, 100 vendors and 100 concurrent gallery visitors per wedding within real infrastructure/quota limits. These are test baselines, not new hard product caps. Photos are limited by approved bytes, not a fixed count.
- Use secure, authorized database exports and restore tests. Protect credentials and exports; do not assume free Atlas provides managed backup or production SLA. GCS deletion/retention configuration must align with actual photo preservation and billing choices.
- Render free service may sleep; all sessions, counters and pending upload/email state persist outside process. No reliance on ephemeral local storage or an in-memory scheduler.
- Google OAuth, GCS and Resend secrets stored in backend environment; never expose to frontend. Restrict Atlas network access as provider setup permits; dynamic egress risk requires explicit review.

## 12. Validation and release checklist

| Test | Expected |
|---|---|
| First Google login | Create/reuse user by googleSub; no guest account or password field |
| Concurrent wedding creation | Exactly one succeeds for same user |
| Redeem same organizer token twice | Only one join succeeds |
| Concurrent demote/remove last admins | At least one admin always remains |
| Manager admin-only action | Denied server-side |
| Cross-wedding access by ObjectId | No target data returned or changed |
| Cross-wedding event/vendor/assignee link | Rejected |
| Attending count exceeds allowed | Rejected even through direct API |
| Declined RSVP | Count zero; one response per guest |
| Decrease allowed count below confirmed | Rejected |
| Delete event/vendor | Historical tasks/expenses persist; references cleared |
| Expense amount precision | Totals match integer paise; vendor agreed cost excluded |
| Publish website | Only public projection; no private tokens/guest contacts |
| Unpublish website | Public data endpoint no longer resolves |
| Guest opens valid gallery QR | Gallery without authentication; upload flag enforced |
| Guest uploads oversized/invalid image | Rejected server-side; no photo published |
| Parallel uploads exceed 1 GB / 4 GB | Reservation blocks excess; counters consistent |
| Replay upload completion | At most one photo and settlement |
| Upload crashes / expires | Reconciliation cleans orphaned object and frees quota once |
| Delete photo | Hidden and exact object deletion verified before quota release |
| Publish guest photo | Immediately visible after validation in private gallery only |
| Send 20 invitations | One batch, correct recipients, no token leaks |
| Repeat same email batch or ambiguous failure | No blind duplicate sending; quota preserved |
| Exceed quota | Safe error; link/WhatsApp sharing remains |
| Expired session or organizer invite | Rejected irrespective of TTL cleanup timing |
| MongoDB restore | Verify tenant relationships, uniqueness and counters |
| Mobile and concurrency tests | Test signed upload, gallery, RSVP and organizer workflows |

## 13. Implementation sequence

1. Initialize Express/TypeScript project, shared validation, Mongoose connection, Google OAuth identity and sessions.
2. Create users, sessions, weddings, memberships and organizerInvitations; build indexes and test transaction invariants.
3. Implement events, tasks, guests (embedded RSVP/invitations).
4. Implement expenses, vendors and dashboard queries.
5. Implement website settings and YouTube configuration.
6. Implement photos, uploadIntents, quota counters, private signed access and QR generation.
7. Implement manual Resend email batching and rateLimits.
8. Validate database integrity, cross-tenant authorization, quota concurrency, provider limits, backup/restore and E2E workflows.

## 14. Pending design details

The schema is a design baseline, not deployed or tested. The owner should review the following proposed defaults before the implementation:

- The independent Express.js backend and recommended session/OAuth integration approach; exact library selection and cross-origin proxy implementation.
- Session/organizer invite TTL of 7 days, upload permission of 10 minutes, signed read URLs of 15 minutes or less.
- US-region GCS free-tier eligibility, billing, retention/soft-delete settings and quota reconciliation; 4 GB cap cannot itself guarantee free billing.
- Resend sending domain, provider window boundaries and test delivery. Free Vercel/Render constraints remain relevant for a non-commercial pilot.
- Single livestream configuration, date-only strings, default INR and Asia/Kolkata, initial website/gallery flags, exact field length/association limit policies, safe monetary maximum, deletion semantics.
- Final JSON schema/ODM migrations and transaction support, tested against pinned dependencies. No accounts, bucket, indexes or collections have been provisioned as part of this design.

## References

- [Google OpenID Connect — account subject and ID-token validation][google]
- [MongoDB unique indexes][unique]
- [MongoDB TTL indexes][ttl]
- [MongoDB transaction production considerations][transactions]
- [Google Cloud Storage policy form uploads][gcs-forms]
- [Google Cloud Storage generation preconditions][gcs-preconditions]
- [Google Cloud Storage pricing and free allowance][gcs-pricing]
- [Resend pricing][resend]

[google]: https://developers.google.com/identity/openid-connect/openid-connect
[unique]: https://www.mongodb.com/docs/manual/core/index-unique/
[ttl]: https://www.mongodb.com/docs/manual/core/index-ttl/
[transactions]: https://www.mongodb.com/docs/manual/core/transactions-production-consideration/
[gcs-forms]: https://cloud.google.com/storage/docs/xml-api/post-object-forms
[gcs-preconditions]: https://cloud.google.com/storage/docs/request-preconditions
[gcs-pricing]: https://cloud.google.com/storage/pricing
[resend]: https://resend.com/pricing
