import unittest
from fastapi.testclient import TestClient
from app import app

class RetrievalTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)
    def test_health(self):
        self.assertEqual(self.client.get("/health").json(), {"status":"ok","corpus":5,"generation":False})
    def test_citation_verifiable(self):
        r = self.client.post("/retrieve",json={"query":"release regression accessibility","limit":2})
        self.assertEqual(r.status_code,200)
        result=r.json()
        self.assertEqual(result["status"],"retrieved")
        self.assertEqual(result["evidence"][0]["id"],"release-01")
        for item in result["evidence"]:
            source=self.client.get("/documents/"+item["id"]).json()
            self.assertEqual(item["quote"],source["body"])
    def test_unknown_and_stop_words_abstain(self):
        for query in ["astronomy planet", "what is the", "release volcano"]:
            result=self.client.post("/retrieve",json={"query":query}).json()
            self.assertEqual(result["status"],"insufficient_evidence")
            self.assertEqual(result["evidence"],[])
    def test_fts_operators_not_interpreted(self):
        r=self.client.post("/retrieve",json={"query":"\" OR * NEAR( : ) -- SELECT"})
        self.assertEqual(r.status_code,200)
        self.assertEqual(r.json()["evidence"],[])
    def test_limits_and_validation(self):
        for payload in [{"query":""},{"query":"x"*301},{"query":"release","limit":0},{"query":"release","limit":True},{"query":"release","url":"https://example.com"}]:
            self.assertEqual(self.client.post("/retrieve",json=payload).status_code,422)
        self.assertEqual(self.client.get("/documents/missing").status_code,404)
    def test_repeatable_rank(self):
        p={"query":"owner release incident","limit":1}
        result=self.client.post("/retrieve",json=p).json()
        self.assertEqual(len(result["evidence"]),1)
        self.assertEqual(result,self.client.post("/retrieve",json=p).json())

if __name__ == "__main__":
    unittest.main()
