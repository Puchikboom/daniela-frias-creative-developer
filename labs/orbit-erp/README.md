# Orbit ERP

Original procurement and inventory workspace with a bilingual interactive front end and a separate loopback HTTP/SQLite backend. Fictional suppliers and office inventory.

## Run locally

Node 24 (built-in SQLite).

```sh
node --test labs/orbit-erp/test.mjs
node labs/orbit-erp/server.mjs /tmp/orbit-lab.sqlite
curl http://127.0.0.1:8097/api/state
curl -X POST http://127.0.0.1:8097/api/commands -H 'Origin: http://127.0.0.1:8097' -H 'X-Orbit-Lab: 1' -H 'Idempotency-Key: demo-receipt-1' -H 'Content-Type: application/json' --data '{"version":1,"type":"receive","order":"PO-101","qty":5}'
```

Replay the same command/key: the original result returns without another stock movement. Reuse a key with different parameters: HTTP 409. Concurrent commands based on the same workspace version are serialized by SQLite BEGIN IMMEDIATE; stale writes fail rather than overwrite stock. An invalid receipt rolls back all changes. The SQLite schema stores products, orders, receipt/audit events, revision metadata and idempotency records.

## UX

- Original warm off-white and forest-teal visual system, strong typographic hierarchy, focused procurement work area, responsive navigation and numeric columns.
- KPI values computed from the current stock, quantities and integer-cent costs.
- Order filtering, selected-order detail, receipt progress, constrained transition actions, new-order form, stock below reorder filter, supplier catalogue and revision history.
- Empty and validation states; semantic controls, keyboard focus, status announcements; scoped horizontal table scrolling on mobile.

## Boundaries

Browser demo runs the same pure domain model with temporary in-memory state, resettable on refresh; it does not connect to the backend. The backend persists SQLite data locally and has no authentication or production hosting. This is a one-warehouse, one-SKU-per-order lab (not a complete commercial ERP). No tax, payments, general ledger, multiple currencies, multiwarehouse transfers or real supplier integrations. Financial figures are synthetic inventory values, not accounting statements. Idempotency response records and audit rows are retained for the local demo; production would require controlled retention, role authorization and operational safeguards.

## Verification

Five automated tests cover legal transitions, partial receipts, over-receipt, cancellation, integer-cent totals, persistent restart, idempotency, stale revisions, actual HTTP requests and origin validation.
