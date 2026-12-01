# Synthetic experiment results

1,000 paired runs, seeds 1–1000; demand cycles 1–7 arrivals/tick; 80% guidance compliance. No physical validation. Metrics are means of per-run outcomes.

| Metric | Guided | Baseline |
|---|---:|---:|
| Peak zone queue | 65.52 | 77.48 |
| Peak carriage passengers | 111.41 | 117.39 |
| Left behind across stops | 424.50 | 616.33 |

Run `node experiment.js` from the repository root to regenerate the CSV and this report. The synthetic model assumes equal capacities, idealized pedestrian motion and no operational safety validation.
