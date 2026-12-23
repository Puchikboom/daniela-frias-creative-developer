import json
import unittest
from urllib.request import Request,urlopen
from urllib.error import HTTPError
from hub import laboratory,Telemetry,TRACE_LIMIT

class TestHub(unittest.TestCase):
    def test_real_http_scenarios_and_metrics(self):
        with laboratory() as (base,_):
            for scenario,status in [("healthy",200),("slow",200),("error",503),("timeout",504)]:
                req=Request(base+"/api/run",data=json.dumps({"scenario":scenario}).encode(),headers={"Content-Type":"application/json"})
                with urlopen(req) as r:
                    trace=json.load(r)
                self.assertEqual(trace["status"],status)
                self.assertEqual(len(trace["id"]),32)
                self.assertEqual(len(trace["spans"]),2)
                self.assertGreater(trace["duration_ms"],0)
            with urlopen(base+"/api/snapshot") as r:
                snapshot=json.load(r)
            self.assertEqual((snapshot["total"],snapshot["errors"],snapshot["retained"]),(4,2,4))
            self.assertEqual(len({t["id"] for t in snapshot["traces"]}),4)
            self.assertEqual(snapshot["traces"][0]["outcome"],"timeout")
            with urlopen(base+"/metrics") as r:
                metrics=r.read().decode()
            self.assertIn('hub_requests_total{scenario="error",status="503"} 1',metrics)
            self.assertIn('hub_request_duration_seconds_bucket{scenario="timeout",status="504",le="+Inf"} 1',metrics)
    def test_bad_input_and_origin(self):
        with laboratory() as (base,telemetry):
            for body,headers,expected in [(b'{"scenario":"http://example.test"}',{},400),(b'bad',{},400),(b'{}',{"Origin":"https://external.test"},403),(b'0'*257,{},413)]:
                req=Request(base+"/api/run",data=body,headers={"Content-Type":"application/json",**headers})
                with self.assertRaises(HTTPError) as error:
                    urlopen(req)
                self.assertEqual(error.exception.code,expected)
            self.assertEqual(telemetry.snapshot()["total"],0)
    def test_ring_and_cumulative_metrics(self):
        t=Telemetry()
        for i in range(TRACE_LIMIT+7):
            t.record({"scenario":"healthy","status":200,"duration_ms":20,"id":str(i)})
        s=t.snapshot()
        self.assertEqual(s["retained"],TRACE_LIMIT)
        self.assertEqual(s["total"],TRACE_LIMIT+7)
        self.assertEqual(s["traces"][0]["id"],str(TRACE_LIMIT+6))
        self.assertEqual(s["average_ms"],20)
        self.assertIn('hub_request_duration_seconds_bucket{scenario="healthy",status="200",le="0.025"} 107',t.metrics())

if __name__=="__main__":
    unittest.main()
