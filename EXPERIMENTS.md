# Publish a paired experiment

Each experiment compares two methods on the same tasks with one model. The first method is the baseline. Keep the ID stable once shared. The site reads the English brief and a small snapshot of measurements. It never executes code from the benchmark repository or calls a model provider.

## Add a study

1. In [Agent Experiments](https://github.com/khasbutdinov/agent-experiments), put the code, reproduction instructions in `README.md` and the public `results.json` together in the study folder, for example `experiments/exp-002/`. Remove confidential inputs, credentials, logs and private answers before publishing. Record the full commit ID that contains the reviewed results.
2. On a new site branch, copy [the first brief](content/experiments/exp-001.json) to `content/experiments/exp-002.json`. Match the ID to the study folder. Replace every study-specific field, including the [source](#pin-the-source). Set the date to the editorial date in Buenos Aires, on or after the last run.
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

## Pin the source

For EXP-002, set these fields in the brief's `source` object.

| Field | Value |
| --- | --- |
| `repository` | `khasbutdinov/agent-experiments` or another public repository under `khasbutdinov` |
| `revision` | The full commit ID in lowercase hexadecimal (40 or 64 characters) |
| `directory` | `experiments/exp-002` for EXP-002. Use the corresponding lowercase ID for every other study. |
| `format` | `paired-v1` for new studies. EXP-001 uses `mcp-code-v1` for its original data format. |

The importer reads only `results.json` in the specified directory. The reader links point to the same file, folder and README at that commit. If the file is missing, import fails. Changing the directory requires a fresh snapshot. Adding a folder to the benchmark repository alone does not publish a study.

For a commit that stores one study at the repository root, omit `directory` entirely. The [original EXP-001 capture](https://github.com/khasbutdinov/agent-experiments/blob/51cf3fa0d9d3d93a17de6bcc3e7a0d415d290e87/results.json) used this layout.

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

## Archived live batches

The three reviewed study layouts use fixed adapter formats, not arbitrary input paths.

- EXP-002: `delegation-medium-v1` reads `medium/pairs.json`; only the 16 live medium pairs enter the site.
- EXP-003: `discovery-v2` reads `v2/study.json`; the 48 consecutive live attempts are grouped by catalog size and task, with both arms required. Per-task charts pool the six catalog sizes, and the raw linked study retains the size of every attempt.
- EXP-004: `cache-v2` reads `v2/study.json`; the 48 consecutive live attempts are grouped by their recorded pair, task and round. Receipt input and output totals include cache traffic; the token chart is not a cost chart. Estimated costs in the brief come from the linked source. All failed attempts remain in the comparison.

V2 pair timestamps are the first real arm timestamps and fractional milliseconds are preserved. All raw captures remain in the public benchmark repository; the portal stores numeric measurements and reference booleans only. Controls and older pilot batches remain available in the source repository but are not pooled with these live results.
