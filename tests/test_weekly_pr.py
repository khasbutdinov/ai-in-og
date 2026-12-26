"""Replay the PR step against a temporary local origin and an offline gh double."""
import os
import subprocess
import tempfile
import unittest
from pathlib import Path

SCRIPT = (Path(__file__).parents[1] / "scripts/open-weekly-pr.sh").resolve()
WEEK = "2026-12-21"


class PullRequestTest(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        root = Path(directory.name)
        self.work = root / "clone"
        self.work.mkdir()
        self.stub = root / "gh"
        self.stub.write_text("""#!/usr/bin/env bash
set -eu
case "$1 $2" in
  "pr list") echo "$MOCK_COUNT" ;;
  "pr create") echo "$*" >> "$MOCK_LOG" ;;
  *) exit 2 ;;
esac
""")
        self.stub.chmod(0o755)
        self.calls = root / "calls"
        review = root / "review.md"
        review.write_text("Offline test")
        self.env = {
            "PATH": str(root) + os.pathsep + os.environ["PATH"],
            "HOME": str(root), "GIT_CONFIG_NOSYSTEM": "1",
            "GITHUB_REPOSITORY": "khasbutdinov/ai-in-og",
            "GITHUB_REF": "refs/heads/main",
            "WEEK_START": WEEK, "MOCK_COUNT": "0", "MOCK_LOG": str(self.calls),
            "REVIEW_FILE": str(review),
        }
        self.git("init", "--bare", str(root / "origin.git"))
        self.git("init", "-b", "main")
        self.git("remote", "add", "origin", str(root / "origin.git"))
        self.git("config", "user.name", "Offline test")
        self.git("config", "user.email", "tester@example.invalid")
        (self.work / "content/weekly").mkdir(parents=True)
        (self.work / "generated").mkdir()
        self.library = self.work / "generated/library.js"
        self.library.write_text("approved\n")
        self.git("add", ".")
        self.git("commit", "-m", "Initial version")
        self.git("push", "origin", "main")
        self.initial = self.git("rev-parse", "HEAD")
        self.write_draft()

    def git(self, *args):
        return subprocess.run(["git", *args], cwd=self.work, env=self.env, text=True,
                              capture_output=True, check=True).stdout.strip()

    def write_draft(self):
        (self.work / "content/weekly").mkdir(parents=True, exist_ok=True)
        (self.work / f"content/weekly/{WEEK}.json").write_text("{}\n")
        self.library.write_text("draft\n")

    def invoke(self, **overrides):
        return subprocess.run(["bash", str(SCRIPT)], cwd=self.work, env={**self.env, **overrides},
                              text=True, capture_output=True)

    def test_creates_only_a_topic_branch_and_leaves_reviews_alone(self):
        result = self.invoke()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("--head weekly/" + WEEK, self.calls.read_text())
        self.assertEqual(self.git("rev-parse", "origin/main"), self.initial)
        branch = self.git("rev-parse", "origin/weekly/" + WEEK)
        self.assertNotEqual(branch, self.initial)
        self.assertEqual(self.invoke(MOCK_COUNT="1").returncode, 0)
        self.assertEqual(len(self.calls.read_text().splitlines()), 1)

        # Fresh runner after branch creation but before the GitHub API responds.
        self.git("switch", "--detach", self.initial)
        self.write_draft()
        retry = self.invoke()
        self.assertEqual(retry.returncode, 0, retry.stderr)
        self.library.write_text("another draft\n")
        self.assertNotEqual(self.invoke().returncode, 0)
        self.assertEqual(self.git("rev-parse", "origin/weekly/" + WEEK), branch)

    def test_unrelated_staged_file_or_invalid_ref_blocks_the_push(self):
        (self.work / "private.txt").write_text("test\n")
        self.git("add", "private.txt")
        self.assertNotEqual(self.invoke().returncode, 0)
        self.assertNotEqual(self.invoke(GITHUB_REF="refs/heads/other").returncode, 0)
        self.assertFalse(self.calls.exists())
        self.assertEqual(self.git("ls-remote", "--heads", "origin").splitlines(),
                         [self.initial + "\trefs/heads/main"])
