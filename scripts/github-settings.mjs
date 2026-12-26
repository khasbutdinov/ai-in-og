// Administrator tool. Never called by a workflow. No arguments means read-only.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
const repo = "khasbutdinov/ai-in-og";
const settings = JSON.parse(readFileSync(".github/main-rules.json", "utf8"));
const switches = new Set(process.argv.slice(2));
for (const flag of switches)
  if (!["--gate", "--pages", "--weekly"].includes(flag))
    throw Error("Unknown setting");
function run(...args) {
  return execFileSync("gh", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "inherit"],
  }).trim();
}
function api(path, method = "GET", data) {
  const output = execFileSync(
    "gh",
    [
      "api",
      "--method",
      method,
      "repos/" + repo + "/" + path,
      ...(data ? ["--input", "-"] : []),
    ],
    { encoding: "utf8", input: data ? JSON.stringify(data) : undefined },
  );
  return output.trim() ? JSON.parse(output) : null;
}
function rules() {
  return api("rulesets?includes_parents=false&per_page=100").find(
    (r) => r.name === settings.name,
  );
}
function isProtected() {
  const found = rules();
  if (!found) return false;
  const actual = api("rulesets/" + found.id);
  const pr = actual.rules.find((r) => r.type === "pull_request")?.parameters;
  const gate = actual.rules.find(
    (r) => r.type === "required_status_checks",
  )?.parameters;
  return (
    actual.enforcement === "active" &&
    actual.target === "branch" &&
    actual.conditions.ref_name.include.includes("refs/heads/main") &&
    !actual.conditions.ref_name.exclude.length &&
    !actual.bypass_actors?.length &&
    !!pr?.require_code_owner_review &&
    !!pr.dismiss_stale_reviews_on_push &&
    !!gate?.strict_required_status_checks_policy &&
    gate.required_status_checks.some(
      (c) => c.context === "Publication gate" && c.integration_id === 15368,
    )
  );
}
if (switches.size) {
  const user = run("api", "user", "--jq", ".login");
  if (user !== "khasbutdinov") throw Error("Use the repository owner account");
}
if (switches.has("--gate") && !isProtected()) {
  if (rules())
    throw Error(
      "An existing publication ruleset needs review. No rules were replaced.",
    );
  // A green candidate must exist before making this check mandatory.
  const sha = execFileSync("git", ["rev-parse", "HEAD"], {
    encoding: "utf8",
  }).trim();
  const pull = api("pulls?state=open&base=main&per_page=100").find(
    (p) => p.head.sha === sha && p.head.repo?.full_name === repo,
  );
  if (!pull) throw Error("Expected an open PR for local HEAD against main");
  const checks = JSON.parse(
    run(
      "pr",
      "checks",
      String(pull.number),
      "--repo",
      repo,
      "--json",
      "name,state,workflow",
    ),
  );
  if (
    !checks.some(
      (c) =>
        c.name === "Publication gate" &&
        c.state === "SUCCESS" &&
        c.workflow === "Site checks and Pages",
    )
  )
    throw Error("Wait for Publication gate to succeed");
  api("rulesets", "POST", settings);
  if (!isProtected()) throw Error("The new main ruleset could not be verified");
}
if (switches.has("--pages") || switches.has("--weekly")) {
  if (!isProtected())
    throw Error("The main branch publication rules must be active first");
}
if (switches.has("--pages") && api("pages").build_type !== "workflow") {
  const policies = api(
    "environments/github-pages/deployment-branch-policies",
  ).branch_policies;
  if (!policies.some((p) => p.type === "branch" && p.name === "main"))
    throw Error("Check the github-pages branch policy");
  api("pages", "PUT", { build_type: "workflow" });
  if (api("pages").build_type !== "workflow")
    throw Error("Check the GitHub Pages publishing source");
}
const path = "actions/permissions/workflow";
if (switches.has("--weekly")) {
  const current = api(path);
  if (!current.can_approve_pull_request_reviews) {
    api(path, "PUT", {
      default_workflow_permissions: current.default_workflow_permissions,
      can_approve_pull_request_reviews: true,
    });
    if (!api(path).can_approve_pull_request_reviews)
      throw Error("Check the Actions PR setting");
  }
}
console.log(
  JSON.stringify(
    {
      repository: repo,
      gate: isProtected(),
      pages: api("pages").build_type,
      actionsCanCreateAndApprovePRs: api(path).can_approve_pull_request_reviews,
    },
    null,
    2,
  ),
);
