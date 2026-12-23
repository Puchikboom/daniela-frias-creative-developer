# Academy OS
A bilingual original learning product lab. Sequential lessons, assessment gating, retry and completion are modeled in a shared pure state machine. The browser demo uses temporary in-memory state, while the separate local Node 24 API persists a single fictional learner in SQLite and checks revision conflicts and grades every submission on the server.

Run: `node --test labs/academy-os/test.mjs`; API: `node labs/academy-os/server.mjs` (loopback only, GET and JSON POST /progress). Example command: {"type":"lesson","id":"observe","version":0}. Assessment: {"type":"quiz","answers":[1,0,2],"version":3}.

No identity, multi-user isolation, real content management, external LMS, SCORM or production backend. The educational copy and learner state are fictional. Browser demo does not connect to the API.
