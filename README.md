# FlowTube

**Urban Mobility Intelligence · Navigation-first passenger guidance**

> Don't just find the fastest route. Find the right carriage.

![Status](https://img.shields.io/badge/status-research%20prototype-16836d) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black) ![Three.js](https://img.shields.io/badge/Three.js-WebGL-222222?logo=threedotjs) ![License](https://img.shields.io/badge/license-MIT-blue)

[**Interactive simulation**](https://bensuozdemir11.github.io/flowtube/) · [**Navigation concept**](https://bensuozdemir11.github.io/flowtube/navigation.html) · [**Passenger display**](https://bensuozdemir11.github.io/flowtube/display.html) · [**Technical research report**](docs/FlowTube_Technical_Research_Report.pdf)

FlowTube is an independent engineering research prototype exploring how anonymous onboard occupancy sensing and intelligent boarding recommendations could improve passenger distribution across urban rail networks. Its case study follows eight eastbound stations on London's Piccadilly line.

The proposed product is a passenger intelligence layer for existing journey-planning applications, rather than another standalone navigation app. Compatible station departure boards could provide a complementary channel without requiring large new screens at every station.

> **Research boundary:** TfL arrival predictions and service information can be live. All carriage occupancy, passenger demand, sensor readings, station geometry and walking assumptions are synthetic. FlowTube is not affiliated with TfL, Google Maps or Citymapper and is not intended for operational or travel use.

## 01 — Product vision

<table>
<tr><td width="50%"><img src="assets/navigation-concept.jpg" alt="Illustrative mobile navigation integration concept" width="100%"></td><td width="50%"><img src="assets/station-display-concept.jpg" alt="Illustrative existing departure board with carriage guidance" width="100%"></td></tr>
<tr><td><strong>Primary: navigation integration</strong><br>Deliver boarding recommendations within existing journey-planning interfaces, subject to partner compatibility and agreements.</td><td><strong>Complementary: existing station displays</strong><br>Explore concise occupancy icons or text on compatible departure boards; retain an inclusive channel for passengers without smartphones.</td></tr>
</table>

*AI-generated product concepts, not deployed hardware or existing third-party features. Display compatibility and potential cost savings require assessment.*

## 02 — The engineering problem

Passengers often board near their platform entrance or preferred exit, which can concentrate demand in individual carriages even when other parts of the train have spare capacity. FlowTube investigates whether timely information and queue-aware recommendations could distribute demand more evenly.

The research question is: **Can simulated carriage-level occupancy sensing and dynamic boarding guidance reduce local congestion under controlled passenger-demand assumptions?**

## 03 — Interactive demonstrations

| Interface | Purpose |
| --- | --- |
| [Engineering control room](https://bensuozdemir11.github.io/flowtube/) | Interactive WebGL digital twin, scenario controls, virtual radar telemetry, live transport context and comparative analytics. |
| [Navigation integration concept](https://bensuozdemir11.github.io/flowtube/navigation.html) | Explore trade-offs between crowding, walking distance and modelled onward transfer time. |
| [Passenger information display](https://bensuozdemir11.github.io/flowtube/display.html) | View simulated carriage loads and recommended platform waiting zones. |

![FlowTube WebGL engineering control room](assets/digital-twin.jpg)

*Actual prototype screenshot, with synthetic passenger counts.*

Open the control room first, then open the other interfaces in separate tabs of the **same browser profile and origin**. Keep one control-room tab running. The interfaces share snapshots through `localStorage`; they are not a remotely networked signage or navigation service.

### Operating modes

- **Research Mode:** seeded, controlled eight-station simulations; adjustable demand, guidance compliance and sensor failure; comparison against an unguided baseline.
- **Live London Mode:** a single-station trial using a selected eastbound TfL arrival prediction and vehicle identifier. The predicted arrival controls approach timing; it is not a physical train-position feed. Boarding and occupancy remain synthetic.

**Study segment:** South Kensington → Knightsbridge → Hyde Park Corner → Green Park → Piccadilly Circus → Leicester Square → Covent Garden → Holborn.

## 04 — System architecture

```mermaid
flowchart TD
    A[Virtual carriage sensors and platform counters] --> C[Seeded simulation engine]
    B[TfL Unified API: arrivals and status] --> D[Hybrid timing and freshness checks]
    D --> C
    C --> E[Passenger guidance and capacity constraints]
    E --> F[WebGL control room and baseline analytics]
    E --> G[Same-browser snapshot bridge]
    G --> H[Passenger display]
    G --> I[Navigation concept and preference scoring]
```

| Layer | Implementation |
| --- | --- |
| Simulation | JavaScript discrete-time engine with seeded demand and capacity constraints |
| Visualisation | Three.js 0.160.1 / WebGL with a 2D fallback |
| Transport data | TfL Unified API, browser fetch, timeout and freshness handling |
| Guidance | Queue-aware and capacity-aware heuristics; live-mode walking-time constraints |
| Navigation | Projected occupancy, manually selected exit position and walking-time trade-offs |
| Inter-interface communication | Browser `localStorage` snapshots with stale-data checks |
| Deployment | Static HTML/CSS/JavaScript on GitHub Pages |

The proposed production architecture would replace virtual sensors with validated automatic passenger counting hardware, edge processing and an operator-managed data service. Candidate technologies include mmWave radar and overhead time-of-flight door counters. Their performance in crowded rail vehicles has not been tested in this project.

## 05 — Recommendation logic

The navigation demonstration excludes unsuitable candidates using projected spare capacity, sensor availability and a simplified walking budget. Guidance is withheld when timing or snapshot freshness is inadequate, guidance is disabled, or the simulation is not approaching a train arrival.

| Preference | Objective |
| --- | --- |
| Fastest transfer | Minimise modelled onward transfer walking |
| Least crowded | Minimise projected carriage load, including current platform demand |
| Balanced | Combine normalised projected load (70%), transfer walking (20%) and approach walking (10%) |

The walking heuristic assumes five seconds per zone plus a five-second buffer. These values and exit positions are illustrative, not surveyed or accessibility-validated. The navigation scoring extension is separate from the original experimental evaluation below.

## 06 — Experimental evaluation

The original research engine was evaluated using **1,000 paired synthetic experiments** (seeds 1–1,000), with demand cycling from one to seven arrivals per tick and 80% guidance compliance. Guided and unguided scenarios share the same seeded demand. Values below are means of per-run outcomes.

| Metric | Unguided baseline | Guided | Relative reduction |
| --- | ---: | ---: | ---: |
| Peak platform-zone queue (people) | 77.48 | 65.52 | 15.4% |
| Peak carriage load (people) | 117.39 | 111.41 | 5.1% |
| Left behind across departures (counts) | 616.33 | 424.50 | 31.1% |

These findings suggest a potential benefit under the model's assumptions. They are not measured reductions in London Underground congestion, do not represent unique left-behind individuals, and do not validate the later live-mode or navigation extensions.

See the [technical research report](docs/FlowTube_Technical_Research_Report.pdf) for methodology, limitations and deployment considerations.

## 07 — Getting started

No paid hosting, API key or npm dependency installation is required for the current browser prototype. Internet access is needed for the Three.js CDN and optional TfL data. Public API availability and usage limits may change.

```bash
git clone https://github.com/bensuozdemir11/flowtube.git
cd flowtube
python3 -m http.server 8001 --bind 127.0.0.1
```

Open `http://localhost:8001/` in a browser. Stop the server with `Control+C`. Use a separate terminal for Git or tests.

### Automated checks and reproducibility

Node.js 18 or later is required for the test commands:

```bash
node --test tests/*.test.js
node --test navigation.test.js
node experiment.js
```

The research/hybrid suite previously reported nine passing tests; the navigation suite was supplied with five additional tests. Run both against the current checkout before release. The experiment script regenerates its results files; run it in a clean checkout if you want to preserve existing outputs. Automated checks do not substitute for browser testing or physical railway validation.

## 08 — Repository structure

```text
flowtube/
├── index.html                 Engineering control room
├── engine.js                  Simulation and guidance
├── app.js                     Application orchestration
├── scene3d.js                 WebGL visualisation
├── live.js                    TfL API integration
├── hybrid-model.js            Live timing and recommendation constraints
├── display.html               Passenger information display
├── display-model.js           Display data validation and logic
├── display-bridge.js          Snapshot communication
├── display.js                 Passenger display UI
├── navigation.html            Navigation integration concept
├── navigation-model.js        Preference-based recommendations
├── navigation.js              Navigation UI
├── navigation.test.js         Navigation algorithm checks
├── experiment.js              Reproducible synthetic experiments
├── tests/                     Research and hybrid checks
├── docs/                      Technical documentation and research report
├── assets/                    Concept images and prototype screenshots
├── README.md
└── LICENSE
```

Core files shown; stylesheets and repository configuration are omitted for brevity.

## 09 — Deployment strategy and future work

1. **Navigation-first delivery:** explore standardised carriage-level data interfaces, train identity mapping and partner integration with established journey planners such as Google Maps and Citymapper. No partnership or live integration currently exists.
2. **Infrastructure-light station guidance:** assess existing departure-board interfaces for concise icons or text. Where existing equipment cannot support this, consider accessible supplementary displays only after a cost and feasibility study.
3. **Sensor pilot:** evaluate candidate passenger-counting hardware and calibration, communications reliability, measurement uncertainty and privacy safeguards.
4. **Operational validation:** validate walking routes, platform geometry, accessibility, human factors, crowd safety and recommendation behaviour with the operator before any trial in service.

The prototype uses synthetic passenger data and does not collect camera footage or passenger identifiers. The production concept would require privacy, security, safety and operational assessment. No procurement or lifecycle cost estimate has been established.

## 10 — Documentation and references

- [Technical research report — PDF](docs/FlowTube_Technical_Research_Report.pdf)
- [V4 hybrid trial documentation](docs/v4.md)
- [Passenger display documentation](docs/passenger-display.md)
- [Navigation integration concept](NAVIGATION.md)
- [TfL Open Data](https://tfl.gov.uk/info-for/open-data-users) and [Unified API](https://api.tfl.gov.uk/)
- [Piccadilly line route](https://tfl.gov.uk/tube/route/piccadilly/)
- [DB Lightgate passenger guidance](https://lightgate.deutschebahn.com/lightgate-en/Use-Cases/Passenger-Guidance)

## Author and licence

**Bensu Ozdemir** · Independent engineering project · London, UK

[GitHub profile](https://github.com/bensuozdemir11) · [MIT licence](LICENSE)

Powered by TfL Open Data for transport context. FlowTube is an independent simulation-based research project and is not an official TfL product.
