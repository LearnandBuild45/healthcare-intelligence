# Healthcare Intelligence

An early-stage, doctor-first healthcare intelligence platform focused on longitudinal health records, consent-led access, preventive insights, and responsible clinical decision support.

> **Prototype notice:** This repository is an engineering prototype. It is not a medical device, does not provide diagnoses or treatment recommendations, and must not be used for real patient care. Use synthetic data only until security, privacy, clinical, and regulatory requirements have been independently reviewed and met.

## Technology

- **Frontend:** Angular 22
- **Backend:** Java 21 and Spring Boot 4.2
- **Future AI services:** Python, separated behind authenticated APIs where justified
- **Prototype data store:** Firebase Cloud Firestore is a candidate; it is not connected yet
- **Static frontend hosting:** GitHub Pages (Cloudflare Pages is an alternative)

## Repository layout

- `frontend/` — Angular web application
- `backend/` — Spring Boot REST API
- `docs/` — architecture and project decisions
- `.github/workflows/` — continuous integration and GitHub Pages deployment

## Run locally

### Backend

Requirements: Java 21 or later and Maven 3.6.3 or later.

1. Open a terminal in `backend/`.
2. Run `mvn spring-boot:run`.
3. Health endpoint: `http://localhost:8080/api/v1/health`.

### Frontend

Requirements: Node.js 22.22.3 or later within Angular's supported range, plus npm.

1. Open a terminal in `frontend/`.
2. Run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:4200`.

The local Angular app checks the local Spring Boot API. In production builds, the API URL is deliberately left unconfigured until a secured backend host has been selected.

## First milestone

The current foundation provides:
- A responsive Angular dashboard using synthetic placeholder values
- A Spring Boot REST API health endpoint
- Local-development CORS configuration
- Automated frontend and backend build checks
- A GitHub Actions workflow for publishing the Angular static build to GitHub Pages

## GitHub Pages deployment

The workflow at `.github/workflows/deploy-frontend.yml` publishes the Angular app when changes reach `main`.

To enable it:
1. Open repository **Settings → Pages**.
2. Choose **GitHub Actions** as the build and deployment source.
3. Merge the foundation branch into `main` when you are ready for the public website to deploy.

The repository is currently public. On GitHub Free, Pages requires a public repository. Its content is publicly reachable.

**Important:** GitHub Pages hosts static frontend assets only; it does not run the Spring Boot API. The Java API needs a separate Java-capable runtime. Cloudflare Pages is another static frontend host; it also does not run a persistent Spring Boot JVM process. Free hosting tiers have quotas and availability limitations and are suitable for demos and development, not dependable clinical production.

## Firebase

Firebase Spark includes no-cost quotas for several products, including Cloud Firestore, but usage limits apply. The app does not connect to Firebase yet. We will first agree on the data model, authentication, access rules, and audit strategy before adding the Firebase SDK.

Do not commit Firebase service-account keys, private credentials, patient reports, or any real patient data. Use Firebase web configuration only after we agree on security rules and environment configuration. Admin SDK credentials belong only in a secure backend secret store.

## Healthcare safety and privacy rules

- Use synthetic records during development and demonstrations.
- Never place patient data or secrets in source control.
- Add identity verification, role-based access, consent and guardian workflows, encryption, audit trails, backups, and retention controls before any real-data pilot.
- Treat family history and AI-generated risk scores as probabilistic decision-support signals, not diagnoses.
- Keep clinicians responsible for clinical decisions.
- Validate intended use and applicable Indian legal and regulatory requirements before deployment with real patients.

See `docs/architecture/overview.md` for the current architecture and decisions.

## License

No license has been added yet.
