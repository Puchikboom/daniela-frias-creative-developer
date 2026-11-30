# Daniela Frías — Senior Full-Stack Web Developer / Creative Engineer (ES/EN)

**WordPress 14 years · PHP 9 · Front-end/Back-end 8 · React 4.5 · Angular 17+ 5 · C#/.NET 7 · SQL Server/T-SQL 5 · Git/CI-CD 10.** These figures are Daniela's reported professional experience across multiple roles. Independent code examples do **not** establish years of commercial experience by themselves.

## Live portfolio
- **Canonical English:** https://daniela-frias-creative-developer.pages.dev/en/
- **Canonical Spanish:** https://daniela-frias-creative-developer.pages.dev/es/
- **Engineering evidence:** https://daniela-frias-creative-developer.pages.dev/en/engineering/
- **Source repository:** https://github.com/Puchikboom/daniela-frias-creative-developer

Avoid distributing older Cloudflare deployment-preview URLs in CVs or job applications; verify the canonical deployment is current before updating external profiles.

## AI-assisted engineering / Ingeniería asistida por IA

Hands-on tools used in development workflows: **OpenAI Codex, OpenCode, Claude**, LLM-assisted code exploration, debugging, implementation drafting, testing, documentation and human-reviewed agent workflows. These are workflow skills, **not claimed certifications** or proof of production autonomous-agent engineering. An independently implemented [read-only repository inspection prototype](labs/repo-review-agent/) offers deterministic checks and tests; it does not call any LLM.

## Evidence — verified work versus concepts

| Case | Public implementation / evidence | Boundary |
|---|---|---|
| [Forma Studio](labs/forma-studio/) | Independent WordPress/PHP plugin, form validation, CPT, administrator-restricted REST and disposable WordPress/MySQL tests | Prototype, not production security audited |
| [Operations Hub](labs/operations-hub/) | Original Angular 18 UI and local ASP.NET Core 8 in-memory API with xUnit rules tests | Prototype; no SQL Server storage, authentication or Azure deployment | 
| [Repo Review Agent](labs/repo-review-agent/) | Offline read-only Python inspector with structured findings and unit tests | Not LLM-powered or production autonomous | 
| [Pulse Studio](labs/pulse-studio/) | React/TypeScript application, static interactive demo, local PHP/SQLite REST implementation and integration tests | Public demo is browser-local; PHP API is not hosted |
| [ThreadLab](src/) | Original Astro showcase and separate 2D SVG configurator | Conceptual 3D is not a 3D engine |
| Lunaria | Astro website presentation, supplied media | Precise engineering role and production results require confirmation |
| Synova | Svelte/SvelteKit confirmation | Public case focuses on visual brand system |
| VineWinner, Herb Agency, ShuttleFlow and other visual cases | Visual concepts, imagery and walkthroughs | Suggested stacks and features are **not** claimed as implemented |

### Professional skills not yet publicly demonstrated
Angular 17+, ASP.NET Core / C# / SQL Server / xUnit / Azure are reported professional experience. A local Angular/.NET prototype now exists; it is **not** a complete enterprise demonstration with SQL Server, role-based auth or Azure. Similarly, practical AI-agent tool use should not be confused with an independently built production agent; the read-only Python inspector is a first step only. See [Senior engineering evidence roadmap](SENIOR-ENGINEERING-ROADMAP.md).

## Run locally
```bash
npm ci
npm run dev
```
Visit http://127.0.0.1:4321/es/ or /en/.

## Build
```bash
npm run build
npm run preview
```
Deploy the generated `dist/` output to a static host such as Cloudflare Pages. The static host does **not** execute PHP.

## Quality and ethical publication
- [QA and publication checklist](PORTFOLIO-QUALITY.md)
- [Roadmap and case-study standard](SENIOR-ENGINEERING-ROADMAP.md)
- Public engineering labs use only original code and fictional data.
- No confidential employer/client work, fabricated results or unverified implemented frameworks.
- Integration and automated accessibility checks are partial evidence, **not** proof of production readiness or full WCAG conformance.
- Before publishing changes, confirm production build, responsive layouts, screen-reader/keyboard behavior, valid links and real deployment SHA.
