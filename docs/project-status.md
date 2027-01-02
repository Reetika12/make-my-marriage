# Project status

Last updated: 2027-01-02

This file tracks major feature progress for Make My Marriage. Requirements and
contracts remain defined by the other project documents. Update this file as major
features progress, preserving completed milestones and recording remaining work.

## Current progress

| Milestone                             | Status              | Scope                                                                    |
| ------------------------------------- | ------------------- | ------------------------------------------------------------------------ |
| Project scaffold                      | Complete            | Monorepo, frontend/API foundations, tooling and generated API types      |
| Public homepage                       | Complete — UI phase | Responsive Stitch-based design, navigation, FAQs and coming-soon notices |
| Authentication and wedding management | Not started         | Require separate feature approval and implementation                     |

The application currently supports the public homepage and API health endpoint.
Authentication, wedding setup and business workflows are not implemented. No
production deployment is recorded.

## Milestones

### Project scaffold

- Status: Complete.
- Reference: `1d76b8f` on `dev`.
- Delivered: npm workspaces for the Next.js frontend, Express API and shared
  generated OpenAPI types; TypeScript, linting, formatting and build tooling;
  environment validation, optional MongoDB connection, request IDs, health route
  and sanitized API errors; preserved requirements and architecture documents.
- Validation: lint, typecheck, formatting, frontend/API builds and 12 API tests
  passed. Local frontend/API health and error handling were checked.
- Remaining: provider configuration, authentication, business modules and deployment.

### Public homepage

- Status: Complete for the approved UI phase.
- Reference: `0b57245` on `dev`.
- Delivered: corrected desktop/mobile Stitch design, hero workspace illustration,
  comparison, six feature previews, three-step introduction, guest previews,
  FAQs, final call to action and footer. Includes responsive navigation,
  keyboard-accessible disclosures and sign-in-coming-soon dialogs.
- Validation: lint, typecheck, formatting, 12 API tests and frontend/API production
  builds passed. Browser checks covered seven viewport widths, navigation,
  dialogs, focus restoration and reduced motion. Automated accessibility checks
  reported no violations in the four audited states.
- Remaining: Google sign-in and business workflows. Wedding data and controls
  inside product illustrations are examples. Privacy Policy and Terms of Service
  currently show availability notices; legal content is pending.

## Next work and open decisions

- Agree on the next major feature before implementation; authentication and
  sessions are the next proposed module.
- Resolve Manager-only organizer invitation issuance versus the schema role field
  before implementing invitations.
- Approve upload policies and provider/deployment configuration before implementing
  those integrations. No paid infrastructure is approved.

## Updating this file

For each major feature, add or update a milestone with its status, delivered scope,
validation performed, remaining work or blockers, and a commit reference when
available. Keep the progress table and last-updated date current. Record partial
work as in progress; mark completion only after implementation and relevant checks.
Do not create entries for every minor edit or treat planned work as delivered.
