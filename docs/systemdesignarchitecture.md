# Make My Marriage — System Design Architecture

| Document control | Value |
|---|---|
| Project | Make My Marriage |
| Current baseline | Latest approved architecture decisions, aligned with supplied schema and REST/OpenAPI v1.0 |
| Source | User-supplied `systemdesignarchitecture.pdf` (Namaste AI Notes, Season 2, Episode 04) |
| Conversion note | Markdown adaptation with current-project decisions first; historical PDF text follows as reference only |

> **Read this section first when scaffolding.** The PDF is a tutorial reference containing Python/FastAPI, S3 examples, shopping, vendor discovery and other features that differ from this project's final approved decisions. Do not implement those historical choices. Use the current baseline below and the PRD/schema/API contracts in this folder.

## 1. Current project architecture

| Concern | Current baseline |
|---|---|
| Architectural style | Modular monolith, not microservices; one backend application with clear module boundaries |
| Frontend | Next.js, TypeScript, deployed on Vercel |
| Backend | Node.js, Express.js, TypeScript, deployed on Render |
| API | REST JSON under `/api/v1`; supplied OpenAPI 3.1 contract |
| Database | MongoDB Atlas M0 cluster, Mongoose ODM |
| Authentication | Google OAuth/OIDC only; opaque server-managed MongoDB sessions |
| Image storage | Private Google Cloud Storage (GCS), approved quotas and signed permissions |
| Media processing | No dedicated processing pipeline; validate format, size and content; CDN deferred |
| Email | Resend, manual batches of no more than 20 recipients, daily/monthly quota controls |
| Livestream | YouTube embed; no video hosting infrastructure |
| Maps | External map links from venue/address, not a Places discovery integration |
| Cost | Free-tier MVP target; verify quotas, sender domain and storage/billing feasibility; no automatic paid-service adoption |

The latest Node.js decision supersedes Python/FastAPI in the PDF. The supplied schema and REST designs specify GCS rather than the earlier S3 preference. The most recent Vercel/Render and Google-only authentication decisions supersede Netlify and local credential/OTP login. The earlier Better Auth preference is not committed where it would conflict with the approved users/sessions model; confirm the OAuth/session library before coding.

### 1.1 System overview

```mermaid
flowchart TD
    Org["Admin / Manager"] --> FE["Next.js + TypeScript (Vercel)"]
    Guest["Guest with capability link"] --> FE
    Visitor["Public website visitor"] --> FE
    FE -->|"Same-origin /api/v1 proxy"| API["Node.js + Express + TypeScript (Render)<br/>Modular monolith"]
    API -->|"Mongoose"| DB[("MongoDB Atlas")]
    API <-->|"OIDC authorization-code exchange"| Google["Google OAuth"]
    API -->|"Manual batches ≤ 20"| Email["Resend"]
    API -->|"Scoped signed upload/read permission"| FE
    FE <-->|"Direct image transfer"| GCS[("Private Google Cloud Storage")]
    API -->|"Inspect/finalize/delete exact object generation"| GCS
    FE -->|"Public livestream embed"| YouTube["YouTube"]
    FE -->|"Venue link"| Maps["External map page"]
```

The frontend communicates with the single REST backend. All business authorization and persistence occur in the backend. The database stores wedding data and image metadata; binary files are stored in GCS. The diagram is a Markdown-compatible replacement for the historical image, updated to this project's current stack.

### 1.2 Backend module boundaries

Keep the 15 approved product modules represented in a modular monolith: authentication, wedding setup, organizer management, dashboard, events, tasks, guest management/RSVP, event-wise invitation association, digital invitations/email, expenses, vendors, wedding website, gallery/guest uploads/QR, wedding settings and livestream. Shared infrastructure includes configuration, validation, session/role/tenant guards, error handling, database connection, transactions, signed storage grants, email quota accounting and rate limiting. This is a conceptual module breakdown, not approval of a particular repository tree or package selection.

### 1.3 Identity and tenancy

- One authenticated user has at most one active wedding membership; each wedding has one or more organizers.
- Exactly two roles: ADMIN and MANAGER. Admin controls membership; both roles manage normal wedding operations.
- The server derives active wedding scope and role, never trusts request `weddingId`. Every wedding-scoped record carries the tenant ID; the wedding's root `_id` identifies the tenant.
- Google stable subject is the user identity. Validate the OAuth authorization-code flow with state, nonce, PKCE and established libraries. Use revocable opaque session cookie and live membership checks; protect mutations with CSRF and exact origin checks.
- Separate guest capability links: personalized invitation and private gallery. One-use expiring organizer join links require authentication; delivery email does not need to match Google's account.
- Published wedding pages are public but project only approved fields. Private gallery tokens, contact data and RSVPs are never exposed by public site APIs.

### 1.4 Storage and media

- Decimal quotas: 1,000,000,000 bytes per wedding; 4,000,000,000 bytes application-wide; 5,000,000 bytes per image. Includes retained covers and gallery photos, and safe in-flight reservation accounting.
- Issue scoped expiring upload permissions only after role/capability, type, size, quotas and rate-limit checks. Upload direct to the private bucket; validate staged generation, actual size/content and safely finalize to immutable storage, with idempotent completion.
- No public bucket, photo blobs in MongoDB, persistent signed URLs or automatic deletion of retained photographs. Clean abandoned temporary uploads only; track deletion/cleanup before returning capacity.
- Guest uploads are configurable, directly published to private gallery after validation, no moderation queue. A single wedding gallery QR is generated from the private share link.
- Public wedding site only shows explicitly selected READY photos. Short-lived read/download permissions; no claim of instant revocation of previously issued signed URLs.

### 1.5 Email and external integrations

- Resend via explicit organizer action. Max 20 guest recipients per batch. Account-wide daily/monthly quota configured from real provider limits; persist idempotency and submission status, handle partial/uncertain responses.
- No automated mail queue, scheduler, paid sending service, WhatsApp backend or SMS integration; share prefilled WhatsApp link/text from frontend.
- A verified production Resend sending domain or acceptable free solution remains unresolved. Do not assume the provider's testing sender can send to all recipients. Preserve manual link sharing as an independent path.
- Use external YouTube embed from validated video ID associated with a wedding event; avoid accepting arbitrary iframe HTML. Use map links rather than vendor discovery APIs.

### 1.6 Deployment and operating constraints

- Deploy Next.js to Vercel and Node API to Render. The backend stays a modular monolith even with separate frontend hosting.
- Prefer a browser-visible same-origin `/api/v1` proxy. Verify cookie, body, method, status and redirect forwarding plus exact Google OAuth callback on the deployed setup; solve topology before release if free hosting is incompatible.
- Separate environment configuration and credentials; no committed secrets. Use private Atlas/GCS credentials and least privilege; redact links/PII from logs.
- Atlas must support transactions and required unique indexes. Test invariant-sensitive multi-document operations, external side effects, retry semantics and storage cleanup.
- Free tiers and credits are not a perpetual cost guarantee. Review Vercel/Render/Atlas/GCS/Resend limitations and terms before release. Do not sign up for paid infrastructure without approval.
- The system is intentionally not designed as distributed microservices. Avoid queues, Redis, paid CDN, complex orchestration and additional infrastructure unless a later reviewed need justifies them.

### 1.7 References and contract precedence

- `PRD.md`: current business scope.
- `Make_My_Marriage_MongoDB_Schema_Design_v1.0.md`: persistence and data integrity.
- `Make_My_Marriage_REST_API_Design_v1.0.md`: API semantics, permissions and operational behavior.
- `Make_My_Marriage_OpenAPI_v1.0.json`: machine-readable API contract; its Markdown equivalent is also supplied.
- Historical PDF reference reproduced below for context, **not implementation requirements**.

The API documents distinguish explicitly approved decisions from proposed technical details. Discuss conflicts, framework/auth adapter compatibility, environment/hosting, infrastructure costs and final package choices before generating the project scaffold.

---

## Appendix A — Original PDF reference (historical; not the project's implementation baseline)

*Namaste AI Notes: Season 2 — Episode 04*

### System Design Architecture Documentation using AI

The following is the source PDF's extracted text, with repeated watermark, decorative images and marketing footer removed. The historical embedded diagram is described in text; its visual formatting is not reproduced. Quoted tutorial choices are not current project instructions.

So ideation of the project is done, then features, and we filtered our features too, and then we created our
PRD.
So till now, whatever we have done is the work of a Project Manager.
So now you can think of the PRD as being transferred to the Engineering Team.
Now you are the lead or developer of the project. You need to decide the architecture, tech stack, but we
will just supervise as we did before, and we will use the API only.
So I will give a prompt and provide my preferences.

“PRD looks good to me. Let’s develop a system design architecture diagram for me, and
let me provide our preferences.I want a monolithic app. Use Next.js for frontend, for DB
use MongoDB, and in backend we will use FastAPI + MongoDB. For image storage, we will
use S3.But suppose if you are confused, you can ask AI to ask you questions so that the
tech stack and tools can be finalized, and it will decide based on what it decides.”

You can discuss how things will happen, how it will keep the files, where the backend will reside, and ask
ChatGPT to make you understand. It’s unfair to continue blindly somehow, because most of the time it will
correct, but if you control the things, it would be great for you.
So I have created a diagram. See, this came in one go. We can change it after another prompt, and it might
be that in the future we will change this too, so use your way.

**Historical diagram (text equivalent):** Wedding members, guests, public visitors and future vendors access a single Next.js web application. It calls a monolithic FastAPI backend with modules for auth/users, wedding management, events, guests/RSVP, tasks, shopping, expenses/budget, vendors, invitations, gallery/photos, public website and integrations. Backend uses MongoDB for application records, S3 for media and external Google Maps/Places, YouTube and email/share integrations; the depicted deployment is an AWS-style example. These legacy choices are replaced by the project diagram in section 1.1.

We will use MongoDB Atlas database, and use its free tier for some data.
Read this blog to set up MongoDB. Create MongoDB Database
As of now, we decided to use Mongoose to query in DB. If anything might change, we will discuss later.
Okay, the DB we are using is just for data, not for physical image files. You can store, as our code looks first
storing on GitHub and Google Drive, same way MongoDB for URLs of images, not for exact image data.
For that, S3 or GCS or CloudFront can be used.
Your responsibility is to be curious and keep chatting with your ChatGPT or whatever AI assistant you are
using to make decisions.
So for images, currently I have thought to use Google services. We will see later. For image processing, we
will rely on Next.js first. We will see later, or we might use a CDN.
For email, we will use Resend APIs.
There are many other providers also you can use. Resend gives 100 emails/day free. We will not send so
much mail, else we need to use email providers.
Because if we need to send mail to 1000 people at once, we need to properly design the architecture,
because sending and calling 1000 APIs at once is not a good way.
So we will not complicate email. We will just send at once. We will not do all at once, or will use some
alternative way.
Now see, this is why you can brainstorm: what is the right way? Is it good to send 1000 emails at once? If
not, how does mass email work? So we need to be curious about how things happen.
We are in the era of AI. Ask everything that comes to your mind. So decide in that way.
Here, whatever we are doing or whatever we will do next, doesn’t mean all will be the same for you as well.
So nothing is perfect, but try to be perfect and understand. Don’t go blindly, and never be demotivated if
things don’t come as planned here or will come next, okay?
AI is there, don’t worry. 😄
So, what I mean to say is, over every feature you listed or thought of should be properly planned, and each
answer should have who and what will you use to make that possible.
That’s what we are doing above, and you will do the same.
Like, as we discussed, any guest can upload an image, but can the upload be done on a public URL?
The answer is no. This way, they can spam our database.
So we will have a token-based, expiring URL that will expire after some time. Within that time frame, the
shared person can upload to the URL.
Okay, note this also.
For deployment, we will use Vercel. You can use any other provider for yourself.
There are EC2 instances also. An Amazon EC2 instance is a virtual server in the Amazon Web Services
(AWS) cloud that lets you run applications on demand.
You can use Netlify or anything; it’s your choice. But later, we will also learn by moving things from Vercel
to AWS. So we will learn migration also.
So again, I’m repeating: you can ask your LLM to ask questions to you that you can answer.
So please, if required, do ask ChatGPT to ask questions to you to design the product properly.
So here is the summary of my architectural summary of what we will do.

#### Summary of our Design (original tutorial; superseded choices)

For Make My Marriage, we will build a modular monolithic system using Next.js for the frontend, FastAPI
with Python for the backend/API, and MongoDB Atlas for application data. The wedding will be the main
entity, where 1 account creates 1 wedding, and the Admin can invite family members/organizers such as
Rahul as Manager or Member through an email invitation link; they will sign up/login using Google OAuth,
while guests will not need an account. The dashboard will provide an overall view of the wedding,
including countdown, events, guests, RSVP, tasks, shopping, expenses, vendors and other activities. The
Events module will support default events like Haldi, Mehndi, Sangeet, Wedding and Reception, along with
custom events, and each event can have its own guests, tasks, expenses, vendors, photos and YouTube Live
link. Guest management will use one central guest collection with event-wise attendance/RSVP mapping,
while Tasks will manage wedding activities and Shopping will separately manage items to buy and their
status. Expenses will track the overall wedding budget, event-wise expenses, payments, vendors and
receipts. Vendor functionality will have Vendor Discovery using Google Maps/Places APIs and Wedding
Vendor Management where selected vendors can be attached to events and their quotes, payments,
documents and details can be managed. Invitations will support pre-built digital invitation designs with
shareable links/QRs and Email, WhatsApp and SMS will initially be mocked, while actual email sending
can use Resend. Every wedding will automatically have a public wedding website generated from its
wedding data, with couple details, countdown, events, venue, RSVP, gallery and live-stream information.
Photos and documents will be stored in Google Cloud Storage (GCS) rather than MongoDB; FastAPI will
generate signed/presigned URLs so users and guests can upload photos directly to GCS, and Google Cloud
CDN can be added later for faster gallery delivery at scale. The Gallery will support event-based albums,
private galleries by default, shareable gallery links and QR-based guest photo uploads without login.
YouTube Live URLs will be stored per event and displayed on the public wedding website. Documents can
store vendor contracts, receipts, bills and booking documents. The system will also have a public landing
page and a fully populated Ashu's Marriage demo wedding so visitors can explore the product. The main
flow will be Next.js → FastAPI → MongoDB Atlas, while media will use FastAPI → signed URL → GCS, and
external integrations will include Google OAuth, Google Maps/Places, YouTube and Resend. For
deployment, our current assumption is to deploy the Next.js and FastAPI application as a single monolithic
application environment, with MongoDB Atlas as the managed database and GCS for media storage; the
exact cloud deployment can be finalized during implementation. We will keep clear module boundaries
inside the monolith so that individual modules can be separated later if the product grows. This is our
current system-design baseline; some libraries, providers, deployment details or implementation choices
may change during development based on cost, security, performance, or practical requirements.
Again, I’m saying this is how I have designed it, because from videos, it can’t be possible to do it exactly. So
let’s try our way.
You can try your way. That’s why I repeat: focus on the idea and not just copy.
Note: More time you spend and discuss with AI, less time you debug your project.
Download System Design Architecture PDF and digram Make My Marriage System Design Okay, we’ll
discuss more in the next chapter.
See you, bye-bye!
