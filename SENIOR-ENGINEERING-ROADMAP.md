# Senior engineering portfolio — delivery roadmap / Hoja de ruta
Updated: 2026-11-30. **Plans below are NOT completed projects.**
This document distinguishes reported professional experience from verifiable independent portfolio code. No employer code, confidential screenshots, customer data or invented outcomes may be included.

## Current public evidence / Evidencia disponible
| Competency | Existing inspectable evidence | Limits |
|---|---|---|
| WordPress / PHP | [Forma Studio](labs/forma-studio/) source, private CPT, nonces, validation, admin-only REST endpoint; disposable WP/MySQL tests | Independent prototype; no production security audit, no public WordPress hosted demo |
| React / TypeScript | [Pulse Studio](labs/pulse-studio/) local API source and tests; browser-local interactive demo | Public demo is not a hosted PHP API; authentication and production readiness are not demonstrated |
| Creative front-end | ThreadLab original SVG configurator and Playground | Design prototypes are not evidence of 3D rendering, checkout or live enterprise integrations |
| CI/CD / accessibility | [Quality checklist](PORTFOLIO-QUALITY.md) and GitHub Actions | Automated checks do not guarantee WCAG conformity or real-user Core Web Vitals |
| Angular 17+ / C# / .NET / SQL Server / xUnit / Azure | Professional experience reported by Daniela | **No publicly verified implementation located in this repository** |
| Agentic AI | Practical developer-tool workflows reported by Daniela | **No independent secure agent implementation documented yet** |

## Phase 0 — Release and credibility
- [ ] Validate canonical production URL `https://daniela-frias-creative-developer.pages.dev/en/` and ES counterpart at 390/768/1440px.
- [ ] Confirm deployment is from latest `main` commit and Cloudflare Pages build succeeds.
- [ ] Update the CV, LinkedIn, freelance profiles and GitHub profile to link to canonical production URL, not an old hash-prefixed preview.
- [ ] Verify navigation, contact links, media copyright and security before announcing new work.
- [ ] Keep factual experience years consistent across all public profiles.

## Phase 1 — Technical case studies (existing code)
### Forma Studio 2 — WordPress/PHP
- [ ] Extend plugin with an admin triage screen, clear consent/retention and deletion policies, capability checks, secure settings and documented hook architecture.
- [ ] Add repeatable tests for unauthorized requests, malformed input, duplicate submission and data deletion.
- [ ] Document threat model, WordPress nonce limitations and operational deployment considerations.
- [ ] Consider an **isolated** WooCommerce inventory/API connector only after base plugin is safe and tested. No customer data.
- [ ] Add verified screenshots and a case study: problem, constraints, implementation, trade-offs, tests and limitations.

### Pulse Studio 2 — React/TS/PHP/SQL
- [ ] Add component and integration tests, pagination, request cancellation, error/empty/loading states and role boundaries.
- [ ] If making backend public: implement and test authentication, authorization, rate limiting, logging and secure deployment **before** opening any write endpoint.
- [ ] Keep static public demo browser-only until security review.
- [ ] Include real architecture diagram and CI screenshots from retained artifacts; measure actual production Lighthouse/CWV only with reproducible evidence.

## Phase 2 — Enterprise application (NEW, not built)
**Operations Hub:** Angular 17+ + reactive forms + C#/.NET 8+ API + SQL Server + xUnit + Azure deployment.
- [ ] Define synthetic-data domain: work orders, assignees, status, audit log, approvals and role permissions.
- [ ] Design authenticated API contract (OpenAPI), database schema, validation strategy and architectural decision records.
- [ ] Angular client: reusable accessible components, reactive forms, route guards, loading/error states.
- [ ] ASP.NET Core API: well-scoped services, persistence, role-based authorization and safe request validation.
- [ ] xUnit API tests, integration tests with disposable SQL database, E2E flows and CI.
- [ ] Deployment with verified staging configuration and no real third-party personal data.
- [ ] Case study with measured performance, security limitations and documented design trade-offs.

## Phase 3 — Original AI agent (NEW, not built)
**Repo Review Agent:** TypeScript or Python; constrained tools; synthetic sample repository.
- [ ] Read-only repository inspection and diagnostics using allowlisted tools.
- [ ] Evidence-based proposals, patch previews and **human approval** before writes.
- [ ] Prompt-injection safeguards, secret redaction, tool-scope boundaries, cost budgets and log controls.
- [ ] Deterministic tests and evaluation cases; verify accuracy and failure handling.
- [ ] Document that using Codex/OpenCode professionally is not the same as building a robust autonomous agent.

## Senior case-study template / Plantilla para cada caso
1. **Problem** — user/business context, genuine constraints, project type (professional anonymized / independent / concept).
2. **Role** — what Daniela personally implemented; team/collaboration context; no invented ownership.
3. **Architecture** — component and data-flow diagram; alternatives and decisions.
4. **Delivery** — implementation, tests, deployment, review and maintenance decisions.
5. **Proof** — source links, tested live demo or screenshots, date-stamped test output.
6. **Results** — only verifiable metrics; if not collected, state "not measured".
7. **Limitations** — incomplete functionality, known risks and honest next steps.

## Release gates
- Build and repository test suite pass on a clean checkout.
- No real credentials or sensitive data.
- Keyboard and screen-reader manual review plus automated checks.
- Responsive review at 390, 768 and 1440 px.
- Deploy after review/approval; verify real public URL and deployment commit.
