#!/usr/bin/env bash
set -euo pipefail

# Read-only preparation happens before this step. Never edit a reviewer's branch.
[[ "$GITHUB_REPOSITORY" == "khasbutdinov/ai-in-og" ]]
[[ "$GITHUB_REF" == "refs/heads/main" ]]
[[ "$WEEK_START" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]]
[[ -s "$REVIEW_FILE" ]]
branch="weekly/$WEEK_START"
edition="content/weekly/$WEEK_START.json"
repo=$GITHUB_REPOSITORY
previous=$(gh pr list --repo "$repo" --state all --head "$branch" --base main --json number --jq 'length')
if [[ "$previous" != 0 ]]; then
  echo "A PR already exists for $WEEK_START. Leaving it unchanged."
  exit 0
fi

# Authenticate only for this Git process. Checkout never persists a token.
remote_git() {
  git -c credential.helper= -c 'credential.helper=!gh auth git-credential' "$@"
}
base=$(git rev-parse HEAD)
current=$(remote_git ls-remote origin refs/heads/main | cut -f1)
if [[ "$base" != "$current" ]]; then
  echo "The default branch changed. Run again on current main." >&2
  exit 1
fi
git add -- "$edition" generated/library.js
git diff --cached --check
if [[ "$(git diff --cached --name-only)" != "$(printf '%s\n' "$edition" generated/library.js)" ]]; then
  echo "Unexpected weekly file set." >&2
  exit 1
fi
existing=$(remote_git ls-remote origin "refs/heads/$branch" | cut -f1)
if [[ -z "$existing" ]]; then
  git -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
    commit -m "Prepare Weekly Intelligence for $WEEK_START"
  remote_git push origin "HEAD:refs/heads/$branch"
else
  # A prior push may have succeeded just before the PR API timed out.
  remote_git fetch --no-tags --depth=1 origin "refs/heads/$branch"
  if ! git diff --cached --quiet FETCH_HEAD --; then
    echo "An existing branch contains other changes. Leaving it untouched." >&2
    exit 1
  fi
fi
gh pr create --repo "$repo" --base main --head "$branch" \
  --title "Weekly Intelligence · $WEEK_START" --body-file "$REVIEW_FILE"
