# Architecture

```mermaid
flowchart TD
 A[Virtual carriage radar] --> C[Discrete-time simulation]
 B[Virtual platform counters] --> C
 C --> D[Zone recommendation]
 D --> E[Passenger movement and boarding]
 E --> C
 C --> F[Canvas station view]
 C --> G[Baseline comparison and CSV]
```

Each scenario maintains its own train, queues, individual waiting passengers, seeded random stream, sensor readings and counters. The route advances through approach (45 ticks), boarding (12 ticks), and departure (8 ticks). One tick represents an illustrative second. The browser runs both scenarios locally. No MQTT, FastAPI or WebSocket service is implemented; these are potential future integration points for physical sensors. A production gateway would require timestamped train/carriage IDs, authenticated messages, freshness checks and safe fallback.

Virtual sensors introduce bounded count noise; the C4 outage removes that reading from guidance. Platform counters are displayed; the controller uses exact simulated platform queue state, a simplifying assumption. Guidance is not sent during boarding or departure. Zone assignment includes predicted load, queue pressure and walking distance. It is a heuristic, not a certified optimiser.

## V2 additions
`scene3d.js` projects 3D coordinates onto Canvas and sorts faces by depth; this is a stylized cutaway rather than a surveyed digital twin. `live.js` fetches optional public service context independently of the deterministic engine. `experiment.js` runs 1,000 paired synthetic scenarios under Node.js. No backend, external rendering library or physical IoT device is required.
