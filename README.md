# FlowTube | Piccadilly Line Edition

An independent, browser-based research prototype exploring whether anonymous carriage occupancy sensing and dynamic platform guidance can distribute rush-hour passengers more evenly.

## Run on macOS

Unzip the project, then double-click `index.html` in Finder. No dependencies, account, API key or sensor hardware required. Alternatively open Terminal in the project directory and run `python3 -m http.server 8000 --bind 127.0.0.1`, then visit http://localhost:8000. Stop the server with Control-C. Node.js 18+ is only required to run `npm test`.

## Demo

- Watch an eastbound train pass through eight real Piccadilly line stations, South Kensington to Holborn.
- Six virtual carriage radar sensors and six platform counters report synthetic counts every simulation tick.
- Change demand, compliance, playback speed, and simulate a sensor outage. Reset before a controlled comparison.
- Compare the guidance experiment with an unguided baseline, and export completed-stop results as CSV.
- Yellow passengers are moving toward their assigned zone; blue passengers are at their assigned zone. Train dots represent approximately five passengers each.

## Architecture

`engine.js` contains a seeded discrete-time simulation and guidance algorithm; `app.js` renders a 2D digital-twin schematic with Canvas and HTML; `style.css` provides the dashboard. No backend or network calls are required. See [architecture](docs/architecture.md), [methodology](docs/methodology.md), [sources](docs/sources.md), [deployment](docs/deployment.md) and [demo script](docs/demo.md).

## Tests

Run `npm test`. GitHub Actions runs the same tests on push and pull request.

## Scope and ethics

Real station names and order; historical six-car configuration reference. All loads, timings, capacities, walking paths and platform geometry are fictional assumptions. This is not live TfL information or a verified operational safety system. No cameras, personal identifiers or real passenger data are collected. No TfL affiliation. A production system requires operator consent, certified hardware, safe platform design, accessibility and human-factors validation.

## License

MIT for the original code. TfL is cited as a factual route source; no TfL artwork or data feed is bundled.

## Version 2 — interactive digital twin

Open `index.html` or serve the repository with `python3 -m http.server 8000`. Drag the scene to rotate; scroll to zoom. Reset camera restores the initial view. The cutaway uses a custom CPU-based 3D projection on Canvas, not Three.js, to remain dependency-free. Radar rings are illustrative, not electromagnetic models. Onboard figures are sampled (one figure per up to three people); platform figures represent individuals.

The optional TfL panel requests Piccadilly line status and outbound arrivals directly from the public Unified API only when Refresh is clicked. It is independent of the simulation, may fail due to rate limits/network/CORS, and does not provide carriage occupancy. Outbound is the API direction label, not a verified match to every simulated eastbound service. No credentials are stored. Powered by TfL Open Data. See https://tfl.gov.uk/info-for/open-data-users/our-open-data.

Run `npm test` for existing engine tests and `npm run experiment` for 1,000 paired synthetic experiments. See [results](docs/experiment-results.md) and [raw CSV](docs/experiment-results.csv). V2 retains the original guidance algorithm and model; accessibility, physical sensors, accurate geometry and operational safety validation are future work.

To upgrade an existing repository, copy all files from this release into the existing repository folder (preserving `.git`), then `git add .`, `git commit -m "Upgrade FlowTube to V2"`, and `git push`. Existing GitHub Pages URL stays unchanged.

## Version 3 — WebGL digital twin

V3 replaces the CPU projection with Three.js 0.160.1, imported from a pinned jsDelivr URL at runtime. No npm installation or build step is necessary. Internet access and WebGL are needed for 3D; a local 2D schematic automatically appears if the import or renderer fails. Serve locally with `python3 -m http.server 8000` and open http://localhost:8000. The header reads LAB 03 / V3. Use Station, Sensor or Crowd heatmap view; drag to orbit, scroll to zoom, and use Fullscreen or Reset camera. The geometry is an open-roof illustrative model, not a surveyed station. The crowd heatmap represents per-zone queue counts relative to assumed capacity, not measured physical density. Up to 650 platform agents are drawn; onboard figures represent up to three people each. The simulation engine, experiment CSV and results are unchanged from V2. TfL live information remains optional and separate. The original five automated engine tests pass; visual WebGL and TfL networking need browser validation. See docs/v3.md.
