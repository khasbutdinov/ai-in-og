#!/usr/bin/env bash
set -euo pipefail

# GitHub-hosted Linux x64 runner. Download only the named, pinned binaries.
scratch=$(mktemp -d)
trap 'rm -rf -- "$scratch"' EXIT
install_tool() {
  local tool=$1 expected=$2 url=$3
  curl --proto '=https' --proto-redir '=https' -fsSL --max-time 90 --retry 2 "$url" -o "$scratch/$tool.tgz"
  echo "$expected  $scratch/$tool.tgz" | sha256sum -c -
  tar -xzf "$scratch/$tool.tgz" -C "$scratch" "$tool"
}
install_tool actionlint 8aca8db96f1b94770f1b0d72b6dddcb1ebb8123cb3712530b08cc387b349a3d8 \
  https://github.com/rhysd/actionlint/releases/download/v1.7.12/actionlint_1.7.12_linux_amd64.tar.gz
install_tool gitleaks 551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb \
  https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x64.tar.gz
"$scratch/actionlint" .github/workflows/*.yml
mkdir "$scratch/tree"
git archive HEAD | tar -x -C "$scratch/tree"
"$scratch/gitleaks" dir --redact --no-banner "$scratch/tree"
