# Operations Hub — Angular 18 + ASP.NET Core 8 prototype

Original independent **local-only** vertical slice for work-order management with fictional data. **Not a finished enterprise platform**, not production-ready, and not employer/client work.

### Implemented
- Standalone Angular 18 and TypeScript with strict checks, reactive forms, status transitions, keyboard-friendly controls, and loading/error states.
- ASP.NET Core 8 minimal API: GET list, POST create, PATCH status; input validation.
- xUnit unit tests covering domain rules.
- In-memory synthetic records (lost on API restart). No identity, database or cloud deployment.

### Local run
Requires Node 20+ and .NET 8 SDK. Run in separate terminals:
```bash
cd labs/operations-hub/backend
dotnet run --urls http://localhost:5000
```
```bash
cd labs/operations-hub/frontend
npm install
npm start
```
Open http://localhost:4200 . The API permits local development origins; **CORS does not provide authentication.**

### Verification
```bash
dotnet test labs/operations-hub/tests/OperationsHub.Tests.csproj
cd labs/operations-hub/frontend && npm run build
```

### Roadmap
SQL Server persistence with migrations; authentication and role-level access control; audit trail, approval states, OpenAPI contracts, E2E tests, CI and Azure deployment. No remote hosting before authorization and security review.
