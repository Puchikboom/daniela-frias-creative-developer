# Identity Core

Original, bilingual identity-and-access-management portfolio lab. The public dark-mode workspace demonstrates a shared role-based policy, synthetic session revocation and an access-decision audit trail. It never requests real credentials, creates real accounts or connects to an identity provider.

## Local HTTP server

Node 22+; no dependencies. **Loopback-only, disposable test data. Not production authentication.**

```sh
node --test labs/identity-core/test.mjs
node labs/identity-core/server.mjs
curl -i -c /tmp/identity-core-demo.cookie -H 'Origin: http://127.0.0.1:8096' -H 'X-Identity-Lab: 1' -H 'Content-Type: application/json' --data '{"username":"viewer","password":"identity-lab-demo-only"}' http://127.0.0.1:8096/api/login
curl -b /tmp/identity-core-demo.cookie http://127.0.0.1:8096/api/me
curl -b /tmp/identity-core-demo.cookie -H 'Origin: http://127.0.0.1:8096' -H 'X-Identity-Lab: 1' -X POST http://127.0.0.1:8096/api/access/manage
rm /tmp/identity-core-demo.cookie
```

All three fictional users (viewer, editor, admin) have the same explicitly public demo password. Each has an independently salted scrypt digest. The server issues a random opaque session cookie and stores its SHA-256 digest; every protected request checks the session and server-side expiry. Origin and custom-header checks constrain browser mutations; cookie attributes are HttpOnly and SameSite=Strict. The server binds to 127.0.0.1, accepts its literal Host, and has bounded session capacity, login attempts and audit history. Sessions and audit records exist only in memory. Users can inspect and revoke their own sessions; admins can read the audit trail.

## Design

- Original charcoal/indigo interface with a navigation rail, decision evaluator, explicit permission matrix, session list and outcome filter.
- Active, denied and granted states use text in addition to colour; keyboard focus, labelled controls and a live result region.
- Counts are derived from the synthetic demo actions, not made-up operational metrics.
- Mobile layout stacks cards and keeps the matrix scrollable independently.

## Scope and security boundaries

Demo and server share the actual policy function. Public UI is a browser-only policy simulator, not connected to the local HTTP API. The HTTP API tests exercise real cookie sessions and server authorization. No OAuth, MFA, passkeys, real account registration, persistent storage, public deployment or production security claim. The loopback HTTP cookie intentionally cannot use a production HTTPS Secure flag; a production system needs HTTPS, secure cookie prefixes, a vetted identity provider, robust anti-abuse controls, durable revocation, per-user identity, and comprehensive security review. The global login quota is a local lab simplification and can deny all demo users temporarily.

Design references: [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) and [Node crypto](https://nodejs.org/api/crypto.html).
