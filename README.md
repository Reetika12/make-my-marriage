# Make My Marriage

A wedding management application for Indian couples and their families.

The current repository contains the application scaffold and public homepage UI. Wedding
management, authentication and external integrations remain future development.

## Stack and architecture

- Node.js 24.24.0 LTS and npm 11.21.3
- npm workspaces with one root lockfile
- Next.js 16, React 19, TypeScript 5.9, Tailwind CSS 4 and Lucide icons
- Express 5, Mongoose, Zod, Helmet and Pino
- ESLint, Prettier, generated OpenAPI types, Node's test runner and Supertest

The frontend forwards `/api/v1` to the Express modular monolith. Express will own
business rules, authorization, persistence and external integrations. Future
hosting is Vercel for web and Render for API, with Atlas and private GCS storage.

```text
apps/
  web/
    src/app/              App Router layout, public homepage and error UI
    src/features/marketing/ Homepage sections, illustrative previews and interactions
    src/lib/              Server configuration and typed health API read
    next.config.ts        Same-origin /api/v1 forwarding
    .env.example
  api/
    src/app.ts            Express setup, independent of server startup
    src/server.ts         Optional infrastructure, listener and graceful shutdown
    src/config/           Validated environment and safe structured logger
    src/db/               Optional Mongoose connection, no business schemas
    src/lib/              HTTP error representation
    src/middleware/       Request correlation and centralized errors
    src/routes/           Health endpoint and automated tests
    .env.example
packages/shared/
  src/generated/api.ts    Generated from the supplied OpenAPI JSON
  src/index.ts            Type-only package exports
docs/                     Preserved project requirements and designs
AGENTS.md                 Persistent project engineering instructions
```

Feature modules, additional route groups, shared UI and utilities are added when
their implementation begins. Only `(marketing)` currently owns a page. Planned
groups are `(auth)`, `(onboarding)`, `(organizer)` and `(guest)`, preserving the
documented `/join`, `/i`, `/g` and `/w/[slug]` paths without route collisions.

Next.js automatic agent-file generation and upgrade reminders are disabled in
`next.config.ts`. The maintained root `AGENTS.md` supplies project guidance.

## Prerequisites and installation

Install the Node.js version in `.nvmrc`. The installed system Node version may
differ, so verify the active shell before installing dependencies.

```sh
node --version
npm --version
npm install
```

If nvm is already installed, `nvm install` followed by `nvm use` selects `.nvmrc`.
The project expects Node 24 and npm 11. All following commands run from the
repository root. Use `npm ci` for reproducible installation from the lockfile.
Do not create per-workspace lockfiles.

## Environment setup

No `.env` file or production credentials are required for local startup.

- Web defaults to `http://localhost:3000`.
- API defaults to `http://localhost:4000`.
- Web forwards `/api/v1/*` to `http://localhost:4000/api/v1/*`.
- MongoDB initialization is skipped when `MONGODB_URI` is unset or empty.

To customize local configuration, optionally copy the examples.

```sh
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env
```

Next.js loads the web environment from `apps/web`. The API uses Node's optional
`.env` loader relative to `apps/api`, including during production start.

### Active configuration

- Web `API_ORIGIN` is server-only and defaults to `http://localhost:4000`. It must
  be an HTTP(S) origin without credentials, path, query or fragment. Rewrite
  configuration is evaluated at startup/build, so rebuild after changing it.
- API `NODE_ENV` defaults to `development`.
- API `PORT` defaults to `4000` and must be an integer from 1 to 65535.
- API `LOG_LEVEL` defaults to `info`.
- API `MONGODB_URI` is optional. Set it only for an intentional isolated database
  connection. A configured connection must succeed before the listener starts.
  Automatic collection and index creation are disabled. No models are registered.

If the API port changes, also change web `API_ORIGIN`. Override web's port with
`npm run dev --workspace=@make-my-marriage/web -- --port 3001` when necessary.

### Future integrations

Google client credentials, callback URL, session/capability secrets, GCS signing
configuration and Resend credentials are documented as commented placeholders in
the API example. They are inactive and will become required only when their
respective modules are implemented. The example names may be refined with the
approved authentication/storage integration.

Keep real secrets outside Git. Never put backend credentials in `NEXT_PUBLIC_`
variables. No public environment variables are required by this scaffold. Client
requests use relative `/api/v1` URLs. `src/lib/env.ts` is consumed by server
configuration and must stay out of Client Components.

## Development

```sh
npm run dev
```

This starts both applications and stops the other process if either exits.
Use Ctrl+C to stop the development servers.

```sh
npm run dev:web
npm run dev:api
```

These commands run either application independently. The homepage can be
rendered while the backend is stopped. API reads through the proxy require the
backend to be running.

### Public homepage UI

The responsive homepage follows the corrected desktop and mobile Stitch designs.
It includes feature and guest-experience previews, navigation, FAQs and the final
call to action. The wedding preview uses fictional example data.

Start planning and Sign in open a short sign-in-coming-soon dialog. The Privacy
Policy and Terms of Service controls show availability notices until legal content
is provided. These notices support keyboard dismissal and return focus to their
trigger. The mobile navigation and native FAQ disclosures work with a keyboard.

```sh
curl http://localhost:4000/api/v1/health
curl http://localhost:3000/api/v1/health
```

Both should return the documented liveness response when both servers are running.

```json
{ "success": true, "data": { "status": "ok" } }
```

API responses include `X-Request-Id` and `Cache-Control: no-store`. Health reveals
no database or provider diagnostics. Unknown routes and parser errors use safe
JSON errors with a matching request ID. Requests are bounded to 128 KB of JSON.
Logging records method, status, duration and a server-generated request ID.

## Builds and production entry points

```sh
npm run build
npm run build:web
npm run build:api
npm run start --workspace=@make-my-marriage/web
npm run start --workspace=@make-my-marriage/api
```

Web produces Next.js output in `apps/web/.next`. API emits ESM JavaScript into
`apps/api/dist` and excludes tests from production output. The shared package has
type-only exports, so no runtime shared build is necessary. Import it with
`import type` in both applications.

For future deployments, install from the repository root so npm can resolve all
three workspaces. Configure Vercel's app root as `apps/web`, retain access to
workspace files, and supply the Render origin through `API_ORIGIN`. Render can
build from the repository root with `npm ci && npm run build:api` and start with
`npm run start --workspace=@make-my-marriage/api`. Pin Node 24 in both providers.
These are deployment instructions for a later phase. No resources are provisioned.

Google fonts are downloaded during the Next.js build and self-hosted in its
output. A first build needs network access to the font provider.

## Quality checks and tests

```sh
npm run lint
npm run typecheck
npm run format:check
npm run format
npm test
```

Type checking runs `next typegen` before checking web routes, including on a fresh
checkout. The health tests use Node's built-in runner through `tsx` and Supertest.
They exercise the exported Express app without starting the production server or
connecting to a database. Tests cover the contract, security/correlation headers,
404 errors, malformed JSON and oversized bodies.

Vitest, React Testing Library and Playwright remain deferred until their tests are
needed. Integration tests for transaction-sensitive features will require a real
MongoDB replica set or suitable isolated Atlas database.

Prettier excludes supplied documentation, generated types and build artifacts.
ESLint excludes generated output. Do not hand-edit generated types or suppress
errors to make checks pass.

ESLint 10 uses the Next.js and React Hooks plugins directly. The aggregate
`eslint-config-next` currently pulls React/import/accessibility plugins whose peer
ranges exclude ESLint 10. This avoids forced peer overrides. Add further supported
frontend lint rules when the corresponding tooling becomes compatible.

## API contract generation

```sh
npm run generate:api
```

The input is `docs/Make_My_Marriage_OpenAPI_v1.0.json`. The output is
`packages/shared/src/generated/api.ts`. Commit the generated file with contract
changes after review. Both applications consume the shared type exports.

The pinned `openapi-typescript` generator requires TypeScript 5 and is now marked
maintenance-only by its publisher. It is a development dependency. Reassess the
generator before future upgrades. Generated types provide compile-time contracts,
while runtime validation and business invariants still belong in the API.

## Project documentation

- [Project status and feature progress](docs/project-status.md)
- [Product requirements](docs/PRD.md)
- [Current architecture and historical reference](docs/systemdesignarchitecture.md)
- [MongoDB schema design](docs/Make_My_Marriage_MongoDB_Schema_Design_v1.0.md)
- [REST API guide](docs/Make_My_Marriage_REST_API_Design_v1.0.md)
- [OpenAPI JSON](docs/Make_My_Marriage_OpenAPI_v1.0.json)
- [OpenAPI Markdown](docs/Make_My_Marriage_OpenAPI_v1.0.md)

## Current status and next phase

Implemented scope includes the workspace/tooling foundation, responsive public
homepage UI, optional database connector, API health/error infrastructure and
generated types.

Authentication, wedding setup, organizers and all other business features remain
unimplemented. Future work starts with approval of the first authentication and
session module, including its contract/library and deployment-cookie behavior.

Before production, resolve Manager-only invitation issuance versus the schema's
broader role field, approve the signed POST upload mechanism and exact technical
defaults, verify same-origin cookie/redirect forwarding, and confirm hosting terms,
GCS billing/region eligibility and a usable Resend sender domain. Vercel Hobby is
intended for personal/non-commercial use and Render Free may sleep. Application
storage quotas do not guarantee zero provider charges. No paid service is approved.
