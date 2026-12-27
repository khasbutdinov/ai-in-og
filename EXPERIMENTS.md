# Publish a paired experiment

Each experiment compares two methods on the same tasks with one model. The first method is the baseline. Keep the ID stable once shared. The site reads the English brief and a small snapshot of measurements. It never executes code from the benchmark repository or calls a model provider.

## Add a study

1. Save the benchmark code, reproduction instructions in `README.md` and a public `results.json` at the root of the benchmark repository. Remove confidential inputs, credentials, logs and private answers before you make any source public. Record the full commit ID in lowercase hexadecimal (40 or 64 characters).
2. On a new branch, copy [the first brief](content/experiments/exp-001.json) to `content/experiments/exp-002.json`. Use the next free identifier, such as `EXP-002`. Replace every study-specific field. Set the date to the editorial date in Buenos Aires, on or after the last run. Set the source repository to a public repository under `khasbutdinov`, pin its commit and use `paired-v1`. The `mcp-code-v1` adapter reads the original EXP-001 capture.
3. Define two method keys and name each scenario. Match the keys in the capture exactly. Write a question, summary, setup, observations, limits, a concrete upstream follow-up and instructions to rerun the study. Identify which variables changed, how answers were scored and which costs the measurements cover. Keep the copy in plain English.
4. Run the commands below from the site repository. The first command imports the measurements. The second reads the same public commit and verifies the saved snapshot without writing to it. Both require network access. The build works offline with installed dependencies.

```sh
npm run experiment -- EXP-002 --write
npm run experiment -- EXP-002
npm run build
npm run check
SITE_ROOT=dist npm run test:browser
```

5. Review the scenario totals, paired rows, CSV, source links, limitations and preview. Include the brief, `content/experiments/runs/exp-002.json`, `generated/exp-002.csv` and `generated/library.js` in the pull request. The publication gate compares changed studies with their pinned sources. A failed fetch or mismatch stops the check. Wait for owner approval before merging.

The build creates `experiments.html`, the individual page (for example, `exp-002.html`), the preview, CSV, sitemap and RSS entry. Search includes the ID, model, scenario names and article text. The latest comparison appears on the home page. The next eligible Weekly Intelligence draft includes a link once. Previously reviewed issues keep their selections.

## Paired capture format

This example uses synthetic values to illustrate one pair. Only measured results belong in a published study.

```json
{
  "provider": "example",
  "model": "example-model",
  "runs": [
    {
      "scenarioId": "task-one",
      "capturedAt": "2026-12-26T14:00:00.000Z",
      "measurements": {
        "direct": {
          "billedInputTokens": 100,
          "billedOutputTokens": 20,
          "latencyMs": 1600,
          "match": true
        },
        "relay": {
          "billedInputTokens": 80,
          "billedOutputTokens": 25,
          "latencyMs": 1700,
          "match": false
        }
      }
    }
  ]
}
```

- The brief and source must agree on provider, model, method keys and scenario IDs. Use a unique combination of scenario and UTC timestamp with millisecond precision. Include both methods for every pair and at least one pair per scenario.
- Use nonnegative integer measurements and a Boolean reference score. The importer retains only the declared measurements, scenario ID, timestamp and provenance. It rejects incomplete pairs and duplicate observations. Check the full source separately before linking it.
- Billed tokens are the sum of billed inputs and outputs across the selected runs. The percentage is `100 × (1 − second total / first total)`. A negative result means the second method used more tokens. Token totals alone do not establish a price difference.
- A match means that a structured answer passed the benchmark's reference check. The median uses the elapsed times for one method. The faster method gets one win for a pair. Ties give neither method a win. The CSV preserves the original pair order and millisecond values.

For a different source layout, add an adapter and tests in [experiments.mjs](scripts/experiments.mjs) and [experiments.test.mjs](tests/experiments.test.mjs). A study with different metrics or more than two methods needs a new comparison design.
