# CollabSpace

An original bilingual editorial workspace demonstrating concurrent revision handling, accessible document editing, comments, and version restoration. Synthetic fixture, not a client project.

## Run

Node 22 or newer, no dependencies.

```sh
node --test labs/collabspace/test.mjs
node labs/collabspace/server.mjs
```

Open http://127.0.0.1:8094/?mode=server in two tabs. Save a draft in one; the other receives the full accepted revision through real Server-Sent Events. If both edit the same revision, one writer receives HTTP 409. Its unsaved text stays in the editor until the user explicitly loads the accepted revision. Comments and restores are also revision-checked. The local server retains state in memory until restart.

The portfolio demo uses localStorage, Web Locks and BroadcastChannel/storage events for same-origin tab synchronization and safe serialized edits. It does not connect to a server. It requires a modern secure-context browser with Web Locks.

## UX decisions

- Original three-column editorial workspace with a document-first layout and stacked mobile reading order.
- Explicit save and unsaved status, preserved stale draft with recovery, visible revision count.
- Semantic HTML controls, labelled fields, visible keyboard focus, live status announcements, no simulated avatars or users.
- History restores create new revisions rather than overwriting old ones; resolution does not delete comments.

## Boundaries

Optimistic whole-document revision locking, **not** per-character CRDT or operational transformation. Server-Sent Events carry snapshots, HTTP carries mutations. In-memory local server, no authentication, remote hosting, multi-document sharing, rich-text formatting, or durable server persistence. Public demo persists only in the browser. Do not enter sensitive data. Limit of 16 simultaneous SSE sessions, 30 snapshots, 100 comments, and bounded request fields.

## Verification

Node tests cover stale write rejection, comments, restoration, validation/retention, actual concurrent HTTP writes and SSE delivery. Browser interaction tests run in portfolio CI.
