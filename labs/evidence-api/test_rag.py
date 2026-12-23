import os
import unittest
from unittest.mock import patch
from fastapi.testclient import TestClient
from app import app, DOCUMENTS
from rag import cosine, ModelUnavailable

class HybridTests(unittest.TestCase):
    def setUp(self):
        self.api=TestClient(app)
    def ask(self,q,mode="offline"):
        return self.api.post("/answer",json={"query":q,"mode":mode})
    def test_exact_quote_and_paraphrase(self):
        for question,expected in [("release regression accessibility","release-01"),("monthly recovery drill","backup-03"),("permissions expiration owner","access-05"),("incident severity owner","incident-02"),("editor reviewer publication","content-04")]:
            result=self.ask(question).json()
            self.assertEqual(result["status"],"answered",question)
            self.assertEqual(result["claims"][0]["id"],expected,question)
            for c in result["claims"]:
                self.assertEqual(c["quote"],self.api.get("/documents/"+c["id"]).json()["body"])
            self.assertEqual(result["vector_provider"],"offline-tfidf")
    def test_abstention(self):
        for question in ("astronomy planet","release volcano","what is the","\" OR * NEAR( : ) -- SELECT"):
            self.assertEqual(self.ask(question).json()["status"],"insufficient_evidence")
    def test_validation(self):
        for payload in [{"query":"x","mode":"cloud"},{"query":"release","limit":True},{"query":"release","url":"https://example.test"},{"query":"x"*301}]:
            self.assertEqual(self.api.post("/answer",json=payload).status_code,422)
    def test_offline_never_calls_model(self):
        with patch("rag.ollama_post",side_effect=AssertionError("network not allowed")):
            self.assertEqual(self.ask("monthly recovery drill").status_code,200)
    def test_ollama_adapter_valid_citations(self):
        vectors=[[1,0],[1,0],[0,1],[0,1],[0,1],[0,1]]
        response={"message":{"content":'{"claims":[{"id":"release-01","quote":'+__import__("json").dumps(DOCUMENTS[0][2])+'}]}'}}
        with patch.dict(os.environ,{"EVIDENCE_EMBED_MODEL":"embed-local","EVIDENCE_CHAT_MODEL":"chat-local"}),patch("rag.ollama_post",side_effect=[{"embeddings":vectors},response]) as mocked:
            result=self.ask("release regression accessibility","ollama")
            self.assertEqual(result.status_code,200)
            self.assertEqual(result.json()["chat_model"],"chat-local")
            self.assertEqual(result.json()["claims"][0]["id"],"release-01")
            self.assertEqual([call.args[0] for call in mocked.call_args_list],["/api/embed","/api/chat"])
    def test_reject_invented_or_unretrieved_quote(self):
        vectors=[[1,0],[1,0],[0,1],[0,1],[0,1],[0,1]]
        for claim in ['{"id":"release-01","quote":"invented"}','{"id":"backup-03","quote":"invented"}']:
            with patch.dict(os.environ,{"EVIDENCE_EMBED_MODEL":"embed-local","EVIDENCE_CHAT_MODEL":"chat-local"}),patch("rag.ollama_post",side_effect=[{"embeddings":vectors},{"message":{"content":'{"claims":['+claim+']}'}}]):
                self.assertEqual(self.ask("release regression accessibility","ollama").status_code,503)
    def test_bad_vectors_and_cloud_model(self):
        with self.assertRaises(ModelUnavailable):
            cosine([1],[1,2])
        with patch.dict(os.environ,{"EVIDENCE_EMBED_MODEL":"remote:cloud"}),patch("rag.ollama_post") as mock:
            self.assertEqual(self.ask("release regression","ollama").status_code,503)
            mock.assert_not_called()
    def test_model_not_called_without_evidence(self):
        vectors=[[1,0],*[ [0,1] for _ in DOCUMENTS]]
        with patch.dict(os.environ,{"EVIDENCE_EMBED_MODEL":"embed-local","EVIDENCE_CHAT_MODEL":"chat-local"}),patch("rag.ollama_post",return_value={"embeddings":vectors}) as mock:
            self.assertEqual(self.ask("astronomy planet","ollama").json()["status"],"insufficient_evidence")
            self.assertEqual(mock.call_count,1)

if __name__=="__main__":
    unittest.main()
