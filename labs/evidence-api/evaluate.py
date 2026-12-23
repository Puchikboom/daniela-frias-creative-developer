"""Reproduce the offline demonstration from the real /answer endpoint."""
import argparse
import json
from pathlib import Path
from fastapi.testclient import TestClient
from app import app

CASES=[
    ("release regression accessibility","release-01"),
    ("monthly recovery drill","backup-03"),
    ("permissions expiration owner","access-05"),
    ("incident severity owner","incident-02"),
    ("editor reviewer publication","content-04"),
    ("astronomy planet",None),
    ("release volcano",None),
    ("what is the",None),
    ("OR NEAR SELECT",None),
]
def evaluate():
    client=TestClient(app)
    examples=[]
    for query,expected in CASES:
        response=client.post("/answer",json={"query":query})
        response.raise_for_status()
        result=response.json()
        actual=result["claims"][0]["id"] if result["claims"] else None
        examples.append({"query":query,"expected":expected,"actual":actual,"passed":actual==expected,"result":result})
    return {"mode":"offline","corpus":"Five fictional English operational notes","cases":len(examples),
            "passed":sum(x["passed"] for x in examples),"examples":examples}
if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--check",action="store_true")
    args=parser.parse_args()
    output=Path(__file__).resolve().parents[2]/"public/evidence-ai/capture.json"
    data=evaluate()
    assert data["passed"]==data["cases"]
    content=json.dumps(data,indent=2,ensure_ascii=False)+"\n"
    if args.check:
        assert json.loads(output.read_text())==data,"Recorded demonstration differs from current evaluation"
    else:
        output.write_text(content)
    print(f"{data['passed']}/{data['cases']} evaluation cases passed")
