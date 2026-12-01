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
