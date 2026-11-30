# Senior engineering portfolio — delivery roadmap / Hoja de ruta
Updated: 2026-11-30. **This is a phased roadmap. The prototypes referenced below are implemented in source but are not production systems. Unchecked tasks are unfinished.**
This document distinguishes reported professional experience from verifiable independent portfolio code. No employer code, confidential screenshots, customer data or invented outcomes may be included.

## Current public evidence / Evidencia disponible
| Competency | Existing inspectable evidence | Limits |
|---|---|---|
| WordPress / PHP | [Forma Studio](labs/forma-studio/) source, private CPT, nonces, validation, admin-only REST endpoint; disposable WP/MySQL tests | Independent prototype; no production security audit, no public WordPress hosted demo |
| React / TypeScript | [Pulse Studio](labs/pulse-studio/) local API source and tests; browser-local interactive demo | Public demo is not a hosted PHP API; authentication and production readiness are not demonstrated |
| Creative front-end | ThreadLab original SVG configurator and Playground | Design prototypes are not evidence of 3D rendering, checkout or live enterprise integrations |
| CI/CD / accessibility | [Quality checklist](PORTFOLIO-QUALITY.md) and GitHub Actions | Automated checks do not guarantee WCAG conformity or real-user Core Web Vitals |
| Angular 17+ / C# / .NET / SQL Server / xUnit / Azure | [Operations Hub](labs/operations-hub/) local Angular 18 + ASP.NET Core 8 UI/API with xUnit source and CI | Local, in-memory prototype only; SQL Server, auth, Azure and enterprise deployment not built |
| AI-assisted coding / agent workflows | Practical Codex, OpenCode and Claude workflows reported by Daniela; [read-only inspection prototype](labs/repo-review-agent/) with Python tests | Original prototype has no LLM or autonomous deployment; no claim of production agent capabilities |

## Phase 0 — Release and credibility
- [ ] Validate canonical production URL `https://daniela-frias-creative-developer.pages.dev/en/` and ES counterpart at 390/768/1440px.
- [ ] Confirm deployment is from latest `main` commit and Cloudflare Pages build succeeds.
- [ ] Update the CV, LinkedIn, freelance profiles and GitHub profile to link to canonical production URL, not an old hash-prefixed preview.
- [ ] Verify navigation, contact links, media copyright and security before announcing new work.
- [ ] Keep factual experience years consistent across all public profiles.

## Phase 1 — Technical case studies (existing code)
### Forma Studio 2 — WordPress/PHP
- [ ] Extend plugin with an admin triage screen, clear consent/retention and deletion policies, capability checks, secure settings and documented hook architecture.
- [x] Add administrator-only inquiry status transition and a real WP integration check for invalid status and unauthorized updates (duplicate handling and deletion pending).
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
- [x] Define starter synthetic work-order domain, assignees and status validation (audit log, approvals and permissions still pending).
- [ ] Design authenticated API contract (OpenAPI), database schema, validation strategy and architectural decision records.
- [x] Add Angular 18 standalone work-order UI with reactive forms and loading/error states (route guards and full accessibility review pending).
- [x] Add local ASP.NET Core 8 minimal API with in-memory state and request validation (persistence and auth still pending).
- [x] Add xUnit tests for the validation/domain rules and a CI workflow (SQL integration and E2E flows pending).
- [ ] Deployment with verified staging configuration and no real third-party personal data.
- [ ] Case study with measured performance, security limitations and documented design trade-offs.

## Phase 3 — Original AI agent (NEW, not built)
**Repo Review Agent:** TypeScript or Python; constrained tools; synthetic sample repository.
- [x] Add bounded read-only local repository inspection and deterministic diagnostics (no LLM execution).
- [ ] Evidence-based proposals, patch previews and **human approval** before writes.
- [ ] Prompt-injection safeguards, secret redaction, tool-scope boundaries, cost budgets and log controls.
- [x] Add initial deterministic unit tests for redaction and file-system boundaries (broader eval harness pending).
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
