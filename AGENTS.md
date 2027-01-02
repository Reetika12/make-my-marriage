# Make My Marriage

## Project and source of truth

Wedding management for Indian couples and families. The current implementation includes the
infrastructure scaffold and public homepage UI. Business modules require explicit approval before
implementation.

Read the relevant documents before each module or contract change.

- `docs/project-status.md` tracks delivered milestones, current progress and
  remaining work. Read it at the start of feature work.
- `docs/PRD.md` defines approved MVP scope and permissions.
- `docs/systemdesignarchitecture.md` defines the current architecture. Its
  historical tutorial appendix contains superseded choices.
- `docs/Make_My_Marriage_MongoDB_Schema_Design_v1.0.md` defines persistence.
- `docs/Make_My_Marriage_REST_API_Design_v1.0.md` defines API semantics.
- `docs/Make_My_Marriage_OpenAPI_v1.0.json` defines wire contracts.
- `docs/Make_My_Marriage_OpenAPI_v1.0.md` mirrors the OpenAPI document.

Discuss contradictions before implementing affected behavior. Known outstanding
items include schema invitation roles versus Manager-only issuance in the API,
and approval of exact upload policies, technical limits and provider setup.
Preserve supplied documents. Do not modify approved API contracts or database
designs without discussing the change.

## Project progress tracking

- Maintain `docs/project-status.md` whenever a major feature is built or materially
  progresses. Update it in the same change as the feature, before reporting work
  complete; no separate reminder from the user is required.
- Record status, delivered scope, validation performed, remaining work or blockers,
  and a commit reference when available. Keep its progress table and last-updated
  date current, and preserve previous completed milestones.
- Distinguish UI-only work, examples and placeholders from working business
  functionality. Mark partial work as in progress and completion only after
  relevant checks. Do not invent results or dates, or log every minor edit.
- This status file records progress; it does not replace approved requirements,
  architecture or API contracts, or authorize new scope.

## Architecture and repository

- npm workspaces, one root lockfile, Node.js 24 LTS, TypeScript strict mode.
- `apps/web` is Next.js App Router, React and Tailwind, intended for Vercel.
- `apps/api` is an Express modular monolith using Mongoose, intended for Render.
- `packages/shared` exports generated types only. Use `import type`. Runtime
  exports require an explicit build/export design before adoption.
- `docs` holds requirements, architecture, contracts and future design references.
- Future integrations are Google OAuth/OIDC, MongoDB sessions, private Google
  Cloud Storage, Resend and embedded YouTube video.
- Follow existing patterns. Prefer simplicity and maintainability. Avoid global
  model/controller directories, generic repositories, DI frameworks, microservices,
  queues and speculative abstractions.

## Frontend conventions

- `app` owns routing, composition, layouts, metadata and route error/loading UI.
- Organize future routes into marketing, auth, onboarding, organizer and guest
  route groups. Groups do not change URLs. Create them when routes are implemented.
- `features` owns feature components, hooks, requests and presentation logic.
- `components/ui` and `components/layout` contain genuinely reused components.
- `lib/api` holds common infrastructure request handling. `lib/utils` is for
  demonstrated reusable utilities. Create directories when used.
- Prefer Server Components. Use Client Components for browser state/events.
- Use the sage, ivory and forest tokens, Manrope headings and Inter body text.
  Preserve accessible semantics, keyboard access, contrast and responsive layouts.
- Keep `lib/env.ts` and server configuration out of Client Components. Only
  explicitly approved `NEXT_PUBLIC_` values may be browser-visible.

## Backend conventions and contracts

- `app.ts` exports Express without opening a port. `server.ts` validates config,
  initializes configured infrastructure, listens and handles shutdown.
- Future feature modules colocate model, routes, controller, service, validation
  and relevant tests. Routes attach middleware. Controllers handle HTTP. Services
  own business rules and database orchestration. Models own persistence.
- REST lives under `/api/v1`. Preserve documented envelopes, status codes,
  pagination, CSRF requirements, request IDs and safe errors. Health is liveness.
- Generate API types with `npm run generate:api`. Never edit generated files.
  TypeScript generation does not provide runtime validation.
- Validate input, reject unknown writable fields and serialize allowlisted DTOs.
  Never pass raw client objects into MongoDB queries or updates.
- Preserve database transaction and idempotency invariants. Call external
  providers outside retriable database transactions. Handle partial/unknown
  provider outcomes without blind retries.

## Identity, tenancy and product constraints

- Google is the only login method. Use opaque revocable MongoDB-backed sessions
  in Secure/HttpOnly cookies, with fresh membership checks and mutation CSRF checks.
  No password/OTP login or browser token storage.
- A user has at most one active wedding membership. A wedding has multiple
  organizers and at least one Admin. Only Admin and Manager roles exist.
- Organizer management is Admin-only. Enforce permissions on the server.
- Tenant documents carry `weddingId`. The wedding root's `_id` is its scope.
  Account/session/global operational records follow their documented scope.
- Derive wedding scope from authorized membership or validated capability.
  Never trust client-supplied `weddingId`. Scope reads, writes, aggregates and
  related IDs, including under concurrent updates.
- Guests have no account. Invitation and gallery capabilities remain separate.
  Public website projections must exclude private data and capabilities.
- RSVP is overall per guest group, with event-specific invitation selection.
- Expenses are actual expenditure in integer paise. Vendors are internally managed
  selected vendors. Preserve history when associations are removed.
- Storage limits are decimal bytes, 1 GB/wedding, 4 GB/application, 5 MB/image.
  Preserve retained photos until authorized deletion. Guest uploads become visible
  privately after technical validation, without manual moderation.
- Use private storage and short-lived signed permissions. Persist reservations
  and recovery state. No public bucket or permanent signed URLs.
- Email is manually submitted in batches of at most 20, with quota and idempotency
  handling. Livestream uses validated YouTube embedding.
- Do not introduce unapproved business features.

## Security, tooling and completion

- Keep secrets outside Git and `NEXT_PUBLIC_` variables. Use placeholders in
  `.env.example`, isolated environment data and least-privilege provider access.
- Never log bodies, full URLs, cookies, capability headers, personal contact data,
  OAuth codes, signed storage grants or raw provider errors.
- Require no provider credentials merely to run the scaffold. Mongoose auto-index
  and auto-collection creation are disabled. Provisioning needs separate approval.
- Use kebab-case files, PascalCase components/types and camelCase functions.
  Preserve required Next.js filenames and documented domain enum values.
- Keep one npm lockfile, declare dependencies in their owning workspace and verify
  engines/peer compatibility. Pin deliberate versions. `openapi-typescript` is a
  maintenance-only development tool. Review its status before future upgrades.
- Ask before significant architecture changes or production dependencies that
  materially affect security, infrastructure or cost.
- No paid infrastructure or cloud resources without explicit approval. Verify
  free-plan terms, sender domain, regions and quotas before deployment.
- Include relevant unit/integration tests with business functionality. Use a real
  MongoDB replica set for transaction behavior. Future preferred tools are Vitest,
  Supertest, React Testing Library and Playwright when needed.
- Run lint, typecheck, relevant tests, formatting checks and affected builds before
  reporting completion. State any checks that could not run.
- Never automatically commit or push. Follow explicit planning-only restrictions
  whenever requested by the user.
