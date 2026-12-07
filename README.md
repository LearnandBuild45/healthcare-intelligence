# Healthcare Intelligence

An early-stage, doctor-first healthcare intelligence platform focused on longitudinal health records, consent-led access, preventive insights, and responsible clinical decision support.

> **Prototype notice:** This repository is an engineering prototype. It is not a medical device, does not provide diagnoses or treatment recommendations, and must not be used for real patient care. Use synthetic data only until security, privacy, clinical, and regulatory requirements have been independently reviewed and met.

## Technology

- **Frontend:** Angular 22
- **Java backend:** Java 21 and Spring Boot 4.2 for business APIs and future integrations
- **Cloudflare data/API layer:** Cloudflare Workers with D1 through a D1 binding
- **Database:** Cloudflare D1 (SQLite-compatible, serverless SQL)
- **Future AI services:** Python behind authenticated, versioned APIs where justified
- **Hosting:** Cloudflare Workers static assets for the current live deployment; GitHub Pages workflow remains an alternative for a static frontend

## Repository layout

- `frontend/` — Angular application, Cloudflare Worker adapter, and D1 migrations
- `backend/` — Spring Boot REST API
- `docs/` — architecture and project decisions
- `.github/workflows/` — continuous integration and optional GitHub Pages deployment

## Run locally

### Java backend

Requirements: Java 21 or later and Maven 3.6.3 or later.

1. Open a terminal in `backend/`.
2. Run `mvn spring-boot:run`.
3. Health endpoint: `http://localhost:8080/api/v1/health`.

### Angular frontend

Requirements: Node.js 22 or later and npm.

1. Open a terminal in `frontend/`.
2. Run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:4200`.

### Cloudflare Worker and D1

The D1 Worker adapter is in `frontend/worker/`. Before deploying it:

1. Create a D1 database named `healthcare-intelligence` in the Cloudflare dashboard.
2. Copy its database ID (UUID).
3. Copy `frontend/wrangler.example.jsonc` to `frontend/wrangler.jsonc` and replace the database ID placeholder.
4. Commit `frontend/wrangler.jsonc` to the deployment branch. The database ID is an identifier, not an authentication secret.
5. Apply the initial schema and fictional demo rows with `npx wrangler d1 migrations apply healthcare-intelligence --remote`.
6. Build the Angular app and deploy with `npx wrangler deploy`.

Never commit a Cloudflare API token. Keep Wrangler's local state directory and local credentials out of source control.

## D1 free-plan notes

Cloudflare currently lists a Workers Free D1 quota of 5 million rows read per day, 100,000 rows written per day, 5 GB total storage per account, up to 10 databases, and a 500 MB maximum size per database. Limits can change. Reaching a daily quota can cause further D1 queries to fail until the quota resets. Check Cloudflare's current pricing and limits before relying on any quota.

D1 is a good fit for a small structured-data prototype. It is not an unlimited or automatically compliant healthcare-record platform.

**Data location warning:** D1 supports APAC as a location hint, but Cloudflare says a location hint does not guarantee a particular location. Its fixed database jurisdictions are currently EU, US, and FedRAMP; there is no India-only jurisdiction listed. Do not put real patient records into D1 until data residency, privacy, and regulatory requirements have been independently reviewed.

## GitHub Pages alternative

The workflow at `.github/workflows/deploy-frontend.yml` can publish Angular static assets from `main` if GitHub Pages is selected in repository Settings → Pages. GitHub Pages does not run Spring Boot or a D1 Worker API. The currently shared live deployment was made using Cloudflare Workers and static assets, not GitHub Pages.

## Security and healthcare safety

- Use synthetic records only during development.
- Never place patient data, medical reports, credentials, private keys, or Cloudflare API tokens in source control.
- Do not expose D1 bindings or database credentials to Angular browser code.
- Add strong authentication, role-based authorization, consent and guardian workflows, encryption, audit trails, backups, and retention controls before any real-data pilot.
- Treat family history and AI-generated risk scores as probabilistic decision-support signals, not diagnoses.
- Keep clinicians responsible for clinical decisions.
- Validate intended use and applicable Indian legal and regulatory requirements before deploying with real patients.

See `docs/architecture/overview.md` for the current architecture and decisions.

## License

No license has been added yet.


## Authentication foundation

The authentication foundation uses **Better Auth** with the existing Cloudflare D1 binding and **Resend** for verification and password-reset email delivery.

Before enabling auth in a deployed environment:

1. Configure a verified sending domain in Resend.
2. Set Worker secrets: `npx wrangler secret put BETTER_AUTH_SECRET` (use a cryptographically random value of at least 32 characters) and `npx wrangler secret put RESEND_API_KEY`.
3. Set non-secret Worker variables `BETTER_AUTH_URL` to the exact public origin (for example, `https://healthcare-intelligence.oneplusnord45.workers.dev`) and `AUTH_EMAIL_FROM` to a sender address on the verified Resend domain.
4. Review the checked-in core schema migration at `frontend/migrations/0002_better_auth.sql` against the installed Better Auth version and configured `role` field. If the Better Auth version or options change, regenerate and review the migration before applying it.
5. Apply the new migration to a local/test database first, then remote D1 after verification.

Auth endpoints are mounted under `/api/auth`. Email/password accounts require email verification; password reset uses the same transactional email provider. New users receive the server-owned `STAFF` role; clients cannot set their own role. Role-based authorization for clinical and admin APIs is a separate required milestone and is not yet enforced by this foundation. Current synthetic demo endpoints remain demo-only and must not be used for real patient records.

Never commit `BETTER_AUTH_SECRET`, `RESEND_API_KEY`, passwords, email tokens, or patient data. Do not use real patient information until authentication, server-side authorization, audit controls, privacy and regulatory reviews are complete.
