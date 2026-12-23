"""Evidence API baseline plus optional citation-constrained hybrid retrieval."""
import re
import sqlite3
import unicodedata
from contextlib import closing
from typing import Annotated
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, ConfigDict

app = FastAPI(title="Evidence API", version="0.2.0", description="Local evidence retrieval and exact-source answers; optional Ollama adapter.")
DOCUMENTS = (
    ("release-01", "Release checklist", "Every release requires a passing regression suite, an accessibility review and a rollback owner."),
    ("incident-02", "Incident handling", "An incident requires a severity assessment, an incident owner and a communication log."),
    ("backup-03", "Backup policy", "The backup policy requires a restore exercise every month. Keep the restore results in the operational log."),
    ("content-04", "Editorial workflow", "An editor drafts content; a reviewer approves it before publication. Revision history is retained."),
    ("access-05", "Access policy", "Access requests require a named system owner, a documented purpose and an expiry date."),
)
STOP = set("a an the is are was were of for to and or in on at as by with how what where when who which does do did can should must be it this that please tell me about".split())

class Query(BaseModel):
    model_config = ConfigDict(extra="forbid")
    query: Annotated[str, Field(min_length=1, max_length=300)]
    limit: Annotated[int, Field(strict=True, ge=1, le=5)] = 3

class Evidence(BaseModel):
    id: str
    title: str
    quote: str
    rank: int
    matched_terms: list[str]

class Retrieval(BaseModel):
    status: str
    evidence: list[Evidence]
    explanation: str

def tokens(text: str) -> list[str]:
    text = unicodedata.normalize("NFKD", text.casefold())
    text = "".join(c for c in text if not unicodedata.combining(c))
    return list(dict.fromkeys(w for w in re.findall(r"[a-z0-9]+", text) if len(w) >= 2 and w not in STOP))[:12]

def retrieve(query: str, limit: int) -> Retrieval:
    terms = tokens(query)
    if not terms:
        return Retrieval(status="insufficient_evidence", evidence=[], explanation="No searchable terms.")
    # Tokens are normalized and restricted to alphanumerics; no user-supplied FTS operators.
    expression = " OR ".join('"' + t + '"' for t in terms)
    with closing(sqlite3.connect(":memory:")) as db:
        db.execute("CREATE VIRTUAL TABLE docs USING fts5(id UNINDEXED, title, body)")
        db.executemany("INSERT INTO docs(id,title,body) VALUES(?,?,?)", DOCUMENTS)
        rows = db.execute("SELECT id,title,body FROM docs WHERE docs MATCH ? ORDER BY bm25(docs), id", (expression,)).fetchall()
    evidence = []
    # Require two distinct matches for multi-term queries. Exact snippets, never generated text.
    minimum = min(2, len(terms))
    for doc_id, title, body in rows:
        matched = [t for t in terms if t in tokens_unbounded(title + " " + body)]
        if len(matched) < minimum:
            continue
        evidence.append(Evidence(id=doc_id, title=title, quote=body, rank=len(evidence)+1, matched_terms=matched))
        if len(evidence) >= limit:
            break
    if not evidence:
        return Retrieval(status="insufficient_evidence", evidence=[], explanation="No document meets the lexical overlap threshold.")
    return Retrieval(status="retrieved", evidence=evidence, explanation="Ranked lexical matches, not proof of semantic relevance or a generated answer.")

def tokens_unbounded(text: str) -> set[str]:
    normalized = unicodedata.normalize("NFKD", text.casefold())
    return set(re.findall(r"[a-z0-9]+", "".join(c for c in normalized if not unicodedata.combining(c))))

@app.get("/health")
def health():
    return {"status": "ok", "corpus": len(DOCUMENTS), "generation": False}

@app.get("/documents/{document_id}")
def document(document_id: str):
    for doc_id, title, body in DOCUMENTS:
        if doc_id == document_id:
            return {"id": doc_id, "title": title, "body": body}
    raise HTTPException(status_code=404, detail="Document not found")

@app.post("/retrieve", response_model=Retrieval)
def search(request: Query):
    return retrieve(request.query, request.limit)


# Backwards-compatible retrieval baseline; new hybrid endpoint is separately opt-in.
from rag import AnswerRequest, ModelUnavailable, answer

@app.post("/answer")
def synthesize(request: AnswerRequest):
    try:
        return answer(request)
    except ModelUnavailable as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc

@app.get("/capabilities")
def capabilities():
    return {"modes":["offline","ollama"],"offline":"BM25 + TF-IDF; exact source extraction",
            "ollama":"optional local embeddings + constrained quote selection"}
