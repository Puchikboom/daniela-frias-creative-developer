# Evidence API

An independent Python/FastAPI retrieval-only reference service for grounded document workflows. It ranks five fictional operational notes using SQLite FTS5/BM25; responses contain exact source excerpts and document IDs. The original lexical /retrieve endpoint deliberately does **not** generate answers, use embeddings, call external URLs or invoke an LLM. A lexical overlap threshold abstains on low-evidence queries; it is a heuristic, not a correctness guarantee.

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


## Evidence AI — hybrid extension (v0.2)

The original `/retrieve`, `/documents/{id}` and legacy `/health` behavior is preserved. New endpoint:

```sh
curl -X POST http://127.0.0.1:8092/answer -H 'Content-Type: application/json' -d '{"query":"monthly recovery drill","mode":"offline"}'
```

Offline mode ranks candidates with the baseline BM25 retrieval plus deterministic TF-IDF cosine similarity and reciprocal rank fusion. A small explicit domain dictionary handles selected paraphrases; it is **not** a neural embedding model. Coverage and abstention thresholds are heuristics. The returned answer is exact source text, not model-generated prose. The five fictional English notes remain read-only.

Optional local Ollama mode uses `/api/embed` for neural vectors and `/api/chat` for JSON quote selection, following the [embedding API](https://docs.ollama.com/capabilities/embeddings) and [local chat API](https://docs.ollama.com/quickstart). Configure explicitly installed, local models before restarting Uvicorn:

```sh
export EVIDENCE_EMBED_MODEL=embeddinggemma
export EVIDENCE_CHAT_MODEL=your-installed-local-chat-model
# POST /answer with mode "ollama"
```

The client only calls 127.0.0.1:11434; no proxy, redirects, client-chosen model or remote URLs. Use locally installed models only. Response size, dimensions and citation structure are checked. The model can select exact complete quotes from retrieved evidence or abstain; fabricated quotes, IDs outside retrieval and malformed output are rejected with HTTP 503. Exact sourcing does not guarantee a relevant or sufficient answer. Model connectivity and inference quality require an actual local Ollama installation; automated tests mock its API, not its intelligence.

Reproduce the public offline demo from the real FastAPI endpoint:

```sh
python evaluate.py --check
```

The checked-in capture contains nine predefined cases (five supported, four abstentions), not a broad accuracy benchmark. The static website only inspects that capture; it sends no documents or questions to a backend. No production service, auth, arbitrary ingestion, persistent vector store or free-form generated answers.
