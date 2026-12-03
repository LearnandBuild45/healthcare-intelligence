# Architecture overview

## Initial shape

Angular browser client → Spring Boot REST API → data services (to be selected and secured).

AI functionality is intentionally not part of the first milestone. When introduced, Python services should be separated behind authenticated, versioned APIs and must not independently diagnose, prescribe, or change a patient's treatment.

## First milestone boundaries

- Static Angular experience with clearly labelled synthetic demonstration content
- Spring Boot health endpoint only
- No patient registration, patient record persistence, authentication, or clinical decision support yet
- No Firebase connection until a project is selected and access rules are reviewed

## Data-store decision

Firestore Spark is a useful no-cost starting point for a small prototype, but its document model and quotas require consideration. A healthcare record system may eventually need relational querying, strict audit trails, FHIR interoperability, and controlled data lifecycle operations. Reassess Firestore against managed PostgreSQL before storing real health data.

## Security requirements before real data

- Strong authentication and role-based authorization for patient, clinician, hospital, and administrator roles
- Consent records, guardian access for minors, revocation, and emergency-access auditing
- Encryption in transit and at rest; secure secret management
- Immutable or tamper-evident access auditing
- Data minimization, retention and deletion policies, backups, and incident response
- De-identification and governance for analytics and public-health reporting
- Threat modelling, penetration testing, and independent security review

## Interoperability and India

Evaluate ABDM/ABHA integration and FHIR R4-based exchange rather than inventing a replacement national patient identifier. Confirm current legal and regulatory requirements with qualified Indian privacy, healthcare, and medical-device counsel before a real-world pilot.

## Deployment boundary

GitHub Pages and Cloudflare Pages are static frontend hosts. They do not run a persistent Spring Boot JVM process. The backend needs a separate Java-capable runtime. Free hosting tiers can sleep, impose limits, or change; they are suitable for demos and development, not a dependable clinical production service.
