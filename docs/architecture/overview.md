# Architecture overview

## Current direction

Angular browser client → Cloudflare Worker API → Cloudflare D1.

The Cloudflare Worker is the narrow data-access layer for D1 because D1 is accessed through Cloudflare Worker bindings. The Angular browser must never receive a D1 binding or a Cloudflare API token.

Spring Boot remains the Java service for business logic, integrations, and future workflows that need a conventional Java application runtime. A later service boundary can connect Spring Boot to the Worker API or another secured internal interface. Do not duplicate database credentials across services without a clear need.

AI functionality is not part of the current milestone. When introduced, Python services should be separated behind authenticated, versioned APIs and must not independently diagnose, prescribe, or change a patient's treatment.

## First D1 milestone boundary

- A read-only D1 API for fictional demo patient profiles
- A D1 schema migration and synthetic seed rows
- No real patient registration or real patient records
- No public write endpoints
- No authentication or consent flows yet; therefore the demo API must contain only synthetic data
- The existing Spring Boot health endpoint remains separate and does not connect to D1 yet

## Why D1

D1 is Cloudflare's serverless SQLite-compatible SQL database. It is queried from Workers using a D1 binding and prepared statements. Bind input values rather than concatenating user input into SQL. Use batch operations for atomic multi-statement writes where appropriate.

The current Cloudflare Workers Free D1 quotas are documented as 5 million rows read/day, 100,000 rows written/day, 5 GB account-wide storage, 10 databases, and 500 MB maximum per database. These figures can change and are not a production capacity guarantee.

## Data location and India

Cloudflare documents APAC as a D1 primary-location hint, not a guaranteed residency commitment. The fixed D1 jurisdiction options are currently EU, US, and FedRAMP; India is not among the listed fixed jurisdictions. Before storing Indian patient information, independently assess data residency, DPDP obligations, contractual terms, clinical requirements, and whether D1 is an appropriate production store.

## Data model sequencing

The first migration creates only a `demo_patients` table. It is deliberately not the production patient schema. Before real records are introduced, design and review a FHIR-aligned longitudinal model, identity mapping, organization/clinician membership, consent and guardian permissions, provenance, audit events, retention rules, and export/deletion processes.

## Security requirements before real data

- Strong authentication and role-based authorization for patient, clinician, hospital, and administrator roles
- Consent records, guardian access for minors, revocation, and emergency-access auditing
- Encryption in transit and at rest; secure secret management
- Tamper-evident access auditing
- Data minimization, retention and deletion policies, backups, and incident response
- De-identification and governance for analytics and public-health reporting
- Threat modelling, penetration testing, and independent security review

## Interoperability and India

Evaluate ABDM/ABHA integration and FHIR R4-based exchange rather than inventing a replacement national patient identifier. Confirm current legal and regulatory requirements with qualified Indian privacy, healthcare, and medical-device counsel before a real-world pilot.

## Deployment boundary

Cloudflare Workers can host the API adapter and serve static Angular assets. D1 is accessed using a Worker binding, not as a conventional network database endpoint/JDBC URL. Spring Boot still requires a Java-capable runtime if it is deployed separately. Free hosting tiers have quotas and availability limitations; they are suitable for demos and development, not dependable clinical production.


## Authentication foundation

Better Auth is mounted by the Cloudflare Worker under `/api/auth`, using the request-scoped D1 binding. Resend is the planned transactional email transport for verification and password reset. New accounts receive a server-owned `STAFF` role by default; clients cannot submit role assignments. The auth schema must be generated, reviewed and applied as a versioned D1 migration before the endpoints can operate. Protected clinical/admin API authorization, invitations, admin bootstrap and durable audit logging remain follow-on work.
