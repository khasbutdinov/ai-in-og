# Publication and weekly reviews

## Before publication

The workflow in [site.yml](.github/workflows/site.yml) runs the **Publication gate** on pull requests into `main` and again on the merged commit. A manual run on `main` also deploys the current revision if it passes. The PR job has read access. Only the deployment job can publish a Pages artifact. The deployment environment must allow the `main` branch.

- Check the workflow files with actionlint. Scan the tracked snapshot with Gitleaks and redact matches. This scan does not cover historical commits.
- Install locked npm packages with lifecycle scripts disabled. Run source and edition tests before regenerating the site so stale committed output fails the check.
- On PRs, compare each added or modified [experiment](EXPERIMENTS.md) with the public results at the specified commit. A mismatch or unavailable source blocks that change. Unrelated PRs and the production build use local data.
- Stage the explicit file list in `dist/`. Exclude the source data, tests, build tools and administrator scripts. Inspect public text, PDF text and links, and spreadsheet cells. Compare each numbered PDF with its Markdown render. The language filter recognizes unexpected writing systems and common non-English phrases. Keep editorial review for terminology, names and factual accuracy.
- Exercise all routes from disk and at a simulated HTTPS subdirectory in Chrome at 390 × 844 and 1360 × 920. The tests check the local destinations, examples and interactions. They do not certify third-party uptime.
- Upload only the verified artifact from `main`. A failing check stops deployment. GitHub Pages continues to serve the last successful deployment.

## Repository activation

This repository currently contains configuration files. The settings on GitHub determine whether they are enforced. Use the owner account with the GitHub CLI. The administrator tool runs locally and has no role in scheduled jobs.

1. Open the installation PR against `main`. Wait for the **Publication gate** result for the proposed commit. Review all changes. Do not merge older PRs containing the same work separately.
2. Run `node scripts/github-settings.mjs` to read the actual settings. With a passing installation PR, `node scripts/github-settings.mjs --gate` installs [the main branch rules](.github/main-rules.json). It checks the PR head and the name and result of the workflow. It refuses to replace an existing rule of the same name.
3. Before merging, run `node scripts/github-settings.mjs --pages` to change the Pages source to GitHub Actions. The script checks the existing environment branch policy first. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
4. With owner authorization, run `node scripts/github-settings.mjs --weekly`. GitHub combines permission for Actions to open and approve PRs in one repository setting. The weekly workflow only opens PRs. The default workflow permission stays unchanged. [Actions permissions](https://docs.github.com/en/rest/actions/permissions#set-default-workflow-permissions-for-a-repository)
5. Review and merge the installation PR. The schedule becomes effective on the default branch. Confirm the first Pages deployment and inspect the next weekly PR. The initial PR introduces the CODEOWNERS file. GitHub uses the base branch's version for subsequent PRs. [Code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)

The ruleset requires a pull request, up-to-date checks from GitHub Actions and resolved review discussions. It blocks deletion and force pushes. Routine changes do not require a second maintainer. Changes under `content/weekly/` require code owner review by `@khasbutdinov`. New commits dismiss stale approvals. Keep the bot as the author of weekly PRs so the owner can approve them. [Ruleset requirements](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)

## Weekly Intelligence

[weekly.yml](.github/workflows/weekly.yml) runs at 12:17 UTC on Mondays, currently 09:17 in Buenos Aires. The time window is the previous local Monday through Sunday. Use **Run workflow** on `main` for a preview. Leave the date blank or choose a Monday in a completed week. Preview defaults to on. A previously issued week is a no-op.

The scheduler reads the public GitHub releases of the seven projects listed in [editions.mjs](scripts/editions.mjs). It checks the most recent 100 releases per project and selects the latest eligible stable release published in the week. It reconstructs the official URL from a known repository and a validated tag. It ignores descriptions, draft releases, prereleases and unrelated URLs. A partial failure is listed for reviewers. If all providers fail, the job stops. If no eligible release is available, the draft omits the release list.

Each draft links to experiments already on the main branch and dated on or before the Sunday of the issue. It skips experiments featured in earlier issues. This lets a late addition appear in the next draft while preserving the archive.

Three readings come from existing cited case studies. Eight themes rotate. The least recently used case in each selected report comes first. The dated files provide the archive. These selections do not claim to be new field events. There are no paid model calls, private data connections or social posts.

The bot can propose only one new file in `content/weekly/` and the rebuilt `generated/library.js`. It checks the base commit, refuses to overwrite existing work and skips a previously opened or closed PR for that week. If a push succeeded but the PR request failed, a retry can use the branch only when its tree still matches the draft. Run the workflow again after a network outage.

### Owner review

1. Open the bot PR and check the three readings, any featured experiments, direct release links, dates, missing sources and the two-file diff. If GitHub displays **Approve workflows to run**, authorize the checks. This is separate from editorial approval. [Workflow triggers with GITHUB_TOKEN](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow)
2. If edits are necessary, update the dated JSON on the PR branch and rerun `npm run build`. Keep the regenerated file with the edit. Review the new commit.
3. Approve the final version and merge only after the gate passes. Closing an unwanted PR leaves the current issue in place. There is no auto-merge step.
4. For a correction after publication, submit a corrective PR and review it through the same gate.

## Local verification

Use an isolated Python environment with Python 3.12, Node.js 24 and Chrome. Use a Python environment outside the checkout or keep it untracked.

```sh
npm ci --ignore-scripts
npm run check
python3 -m pip install --require-hashes --only-binary=:all: -r scripts/requirements-checks.txt
python3 -m unittest discover -s tests -p 'test_*.py'
python3 scripts/preflight.py
SITE_ROOT=dist npm run test:browser
npm run weekly
```

The last command previews the most recent complete week and leaves the working tree unchanged. Use `npm run weekly -- --write` only on an editorial branch, then rebuild. The Linux x64 runner uses `bash scripts/scan-repo.sh` for pinned, checksum-verified scanner binaries.
