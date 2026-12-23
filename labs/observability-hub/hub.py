"""Loopback-only observability lab; real HTTP calls with fictional scenarios."""
from collections import Counter, deque
from contextlib import contextmanager
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import re
import threading
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
from uuid import uuid4

SCENARIOS = {"healthy": (20, 200), "slow": (65, 200), "error": (15, 503), "timeout": (250, 200)}
BUCKETS = (.025, .05, .1, .2, .5, 1)
TRACE_LIMIT = 100
BODY_LIMIT = 256
UPSTREAM_TIMEOUT = .12

class Telemetry:
    def __init__(self):
        self.lock = threading.Lock()
        self.traces = deque(maxlen=TRACE_LIMIT)
        self.counts = Counter()
        self.sums = Counter()
        self.buckets = Counter()
    def record(self, trace):
        key = (trace["scenario"], str(trace["status"]))
        seconds = trace["duration_ms"] / 1000
        with self.lock:
            self.traces.appendleft(trace)
            self.counts[key] += 1
            self.sums[key] += seconds
            for b in BUCKETS:
                if seconds <= b:
                    self.buckets[key, b] += 1
    def snapshot(self):
        with self.lock:
            traces = list(self.traces)
            total = sum(self.counts.values())
            errors = sum(n for (_, status), n in self.counts.items() if int(status) >= 500)
            return {"total": total, "errors": errors, "average_ms": round(1000 * sum(self.sums.values()) / total, 2) if total else 0,
                    "retained": len(traces), "traces": traces}
    def metrics(self):
        lines = ["# HELP hub_requests_total Completed gateway requests.", "# TYPE hub_requests_total counter",
                 "# HELP hub_request_duration_seconds Gateway latency in seconds.", "# TYPE hub_request_duration_seconds histogram"]
        with self.lock:
            for (scenario, status), count in sorted(self.counts.items()):
                labels = f'scenario="{scenario}",status="{status}"'
                lines.append(f'hub_requests_total{{{labels}}} {count}')
                for b in BUCKETS:
                    lines.append(f'hub_request_duration_seconds_bucket{{{labels},le="{b}"}} {self.buckets[(scenario,status),b]}')
                lines.append(f'hub_request_duration_seconds_bucket{{{labels},le="+Inf"}} {count}')
                lines.append(f'hub_request_duration_seconds_sum{{{labels}}} {self.sums[scenario,status]:.8f}')
                lines.append(f'hub_request_duration_seconds_count{{{labels}}} {count}')
        return "\n".join(lines)+"\n"

class Handler(BaseHTTPRequestHandler):
    def log_message(self, *_):
        pass
    def reply(self, status, body, kind="application/json"):
        data = json.dumps(body).encode() if kind == "application/json" else body
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        try:
            self.wfile.write(data)
        except (BrokenPipeError, ConnectionResetError):
            pass

class Inventory(Handler):
    def do_GET(self):
        scenario = self.path.removeprefix("/inventory/")
        trace = self.headers.get("X-Trace-ID", "")
        if scenario not in SCENARIOS or not re.fullmatch(r"[a-f0-9]{32}", trace):
            return self.reply(400, {"error":"invalid request"})
        delay, status = SCENARIOS[scenario]
        start = time.perf_counter()
        time.sleep(delay/1000)
        self.reply(status, {"trace_id":trace, "service":"inventory", "duration_ms":round((time.perf_counter()-start)*1000,3)})

class Gateway(Handler):
    def do_GET(self):
        if self.path == "/health":
            return self.reply(200, {"ok": True})
        if self.path == "/api/snapshot":
            return self.reply(200,self.server.telemetry.snapshot())
        if self.path == "/metrics":
            return self.reply(200,self.server.telemetry.metrics().encode(),"text/plain; version=0.0.4; charset=utf-8")
        if self.path == "/":
            return self.reply(200,self.server.dashboard,"text/html; charset=utf-8")
        self.reply(404, {"error":"not found"})
    def do_POST(self):
        if self.path != "/api/run":
            return self.reply(404, {"error":"not found"})
        # The lab accepts local clients only. Reject cross-origin browsers.
        origin = self.headers.get("Origin")
        if origin and origin != "http://"+self.headers.get("Host",""):
            return self.reply(403, {"error":"origin not permitted"})
        if self.headers.get_content_type() != "application/json":
            return self.reply(415, {"error":"expected application/json"})
        try:
            size = int(self.headers.get("Content-Length","0"))
            if not 0 < size <= BODY_LIMIT:
                return self.reply(413, {"error":"invalid length"})
            data = json.loads(self.rfile.read(size))
            scenario = data.get("scenario") if isinstance(data,dict) else None
            if not isinstance(scenario,str) or scenario not in SCENARIOS:
                return self.reply(400, {"error":"unknown scenario"})
        except (ValueError, UnicodeError):
            return self.reply(400, {"error":"invalid JSON"})
        trace_id = uuid4().hex
        start = time.perf_counter()
        status, child, outcome = 502, None, "upstream_unavailable"
        req = Request(self.server.upstream+"/inventory/"+scenario,headers={"X-Trace-ID":trace_id})
        try:
            try:
                response = urlopen(req, timeout=UPSTREAM_TIMEOUT)
            except HTTPError as exc:
                response = exc
            with response:
                status = response.code
                child = json.loads(response.read(1024))
                if child.get("trace_id") != trace_id:
                    raise ValueError("trace mismatch")
                outcome = "ok" if status < 500 else "upstream_error"
        except (TimeoutError, URLError, OSError, ValueError) as exc:
            timed_out = isinstance(exc, TimeoutError) or isinstance(getattr(exc, "reason", None), TimeoutError)
            status = 504 if timed_out else 502
            child = None
            outcome = "timeout" if status == 504 else "upstream_unavailable"
        elapsed = round((time.perf_counter()-start)*1000,3)
        trace = {"id":trace_id,"scenario":scenario,"status":status,"outcome":outcome,"duration_ms":elapsed,
                 "spans":[{"service":"gateway","duration_ms":elapsed,"status":status},
                          {"service":"inventory","duration_ms":child["duration_ms"],"status":status} if child else
                          {"service":"inventory call","duration_ms":elapsed,"status":status}]}
        self.server.telemetry.record(trace)
        # Control-plane success: the simulated business response is in trace.status.
        self.reply(200,trace)

@contextmanager
def laboratory(gateway_port=0, inventory_port=0, host="127.0.0.1"):
    with ThreadingHTTPServer(("127.0.0.1",inventory_port),Inventory) as inventory:
        with ThreadingHTTPServer((host,gateway_port),Gateway) as gateway:
            gateway.telemetry=Telemetry()
            gateway.upstream=f"http://127.0.0.1:{inventory.server_port}"
            dashboard = Path(__file__).resolve().parents[2]/"public/observability-hub/index.html"
            gateway.dashboard=dashboard.read_bytes()
            threads=[]
            for server in (inventory,gateway):
                th=threading.Thread(target=server.serve_forever,daemon=True)
                th.start()
                threads.append(th)
            try:
                yield f"http://127.0.0.1:{gateway.server_port}",gateway.telemetry
            finally:
                for server in (gateway,inventory):
                    server.shutdown()
                for th in threads:
                    th.join()

if __name__ == "__main__":
    import argparse
    parser=argparse.ArgumentParser()
    parser.add_argument("--port",type=int,default=8090)
    parser.add_argument("--container",action="store_true",help="Bind to container interface; publish to host loopback only")
    args=parser.parse_args()
    with laboratory(args.port,host="0.0.0.0" if args.container else "127.0.0.1") as (url,_):
        print(f"Observability Hub: {url}",flush=True)
        try:
            threading.Event().wait()
        except KeyboardInterrupt:
            pass
