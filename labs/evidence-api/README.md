# Evidence API

An independent Python/FastAPI retrieval-only reference service for grounded document workflows. It ranks five fictional operational notes using SQLite FTS5/BM25; responses contain exact source excerpts and document IDs. It deliberately does **not** generate answers, use embeddings, call external URLs or invoke an LLM. A lexical overlap threshold abstains on low-evidence queries; it is a heuristic, not a correctness guarantee.

## Run locally

Python 3.11+ with SQLite FTS5.

```sh
cd labs/evidence-api
python -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest -v
uvicorn app:app --host 127.0.0.1 --port 8092
```

Open http://127.0.0.1:8092/docs or try:

```sh
curl -X POST http://127.0.0.1:8092/retrieve -H 'Content-Type: application/json' -d '{"query":"release regression accessibility","limit":2}'
```

## Architecture

```mermaid
flowchart LR
 Q[Validated query] --> T[Bounded token normalization]
 T --> F[SQLite FTS5 / BM25]
 F --> C[Overlap threshold]
 C --> E[Exact excerpts + source IDs]
 C --> A[Insufficient evidence]
```

- Fixed read-only corpus indexed in an in-memory SQLite connection per request.
- User input is normalized to a bounded alphanumeric token set, quoted, and passed via a bound SQL parameter.
- Pydantic enforces query length, strict integer limits and rejects unexpected fields.
- Every excerpt can be checked against GET /documents/{id}.
- Offline tests cover validation, abstention, citation integrity, literal handling of FTS operators and deterministic ranking.

## Trade-offs and limitations

This is a small English-language lexical retrieval baseline, not a complete RAG system. BM25 and overlap are not semantic confidence, and relevant paraphrases may be missed. There is no persistent index, auth, ingestion, model inference, user data, production deployment or throughput benchmark. For a production extension, separate ingestion, access control, hybrid retrieval, evaluation sets and citation-grounded generation; evaluate each independently.
