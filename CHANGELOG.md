# @rtorcato/repo-ai

## 3.13.2

### Patch Changes

- 0c4cf15: Add the npm keywords `claude-code-plugin`, `claude-skills` and `agent-skills` so the package is easier to find in agent-skill directories.

## 3.13.1

### Patch Changes

- d98ba69: Pass `qa.command` from the repo config into the daemon's QA review prompt (#479).

## 3.13.0

### Minor Changes

- da59949: Add an opt-in QA review arm (#424). Set `qa: { enabled, paths, command }` in `.repo-ai.json`: a PR touching `paths` gets a third reviewer that runs the change in a throwaway fixture repo with a clean environment and sets `ai-ok-qa` or `ai-changes`; `merge-ready` then requires `ai-ok-qa`. Off by default.
- 73e8d23: The `ai-loop-pickup` workflow now spawns the opt-in QA arm (#476). `loop tier --json` also reports `qa` and `qaCommand` from `.repo-ai.json`; when the arm applies, the workflow runs the QA reviewer only after code and security passed, passes `qa.command` into its prompt, and re-reviews on `ai-ok-qa` like the other arms. `reviewPrompt` takes an optional `qaCommand`.
- 56f6b07: `loop tier` and the tick's combined-reviewer path gain an opt-in `review.tier: "risk"` in `.repo-ai.json`: a PR gets one combined reviewer unless it touches a security-sensitive path or a `review.securityPaths` glob. The default `docs-only` rule is unchanged.
- 31776a7: Add `worktreeRoot` to `.repo-ai.json` (#441): where `loop worktree`, `guard`, `cleanup`, `reap` and the ai-loop skill put ai-* worktrees, with `{repo}` for the checkout name. `$AI_LOOP_WORKTREE_ROOT` and `--worktree-root` still win; unset keeps the sibling `<repo>-worktrees`.

### Patch Changes

- dd66e65: Strip the dev-only `prepare` script from the published manifest (prepack/postpack), so installing the package no longer prints an install-scripts warning.

## 3.12.0

### Minor Changes

- 0fc6492: Add six priority labels to the ai-loop label set: `bug-p1`, `bug-p2`, `bug-p3` for broken things and `fix-p1`, `fix-p2`, `fix-p3` for things that need fixing but aren't broken. `doctor` and `fix labels` now create them. Every agent filing path (the review follow-up prompts, the `ai-issue` and `ai-loop` skills, the pickup Workflow) applies exactly one to a defect or fix, with a shared rubric. `loop tick` picks up `ai-ready` issues in the order `bug-p1`, `fix-p1`, `bug-p2`, `fix-p2`, `bug-p3`, `fix-p3`, then the rest (a plain `bug` still first among those), oldest first within each; `/ai-loop-status` lists the queue the same way. The docs and `LabelChips` show the new labels and rubric.

### Patch Changes

- 87872c1: `loop tick` and `loop watch` report a `gh` TLS failure (Claude Code's sandbox, `x509: OSStatus -26276`) as the one cause of a halt, pointing at `fix sandbox`, instead of falsely saying the repo is unresolvable and `agentUser` is not assignable. The `ai-loop-pickup` Workflow now releases each agent's token estimate when it finishes, so `budgetTokens` caps real output spend rather than skipping reviews after a fraction of it.

## 3.11.0

### Minor Changes

- 9214368: Add a `human-wip` label for an issue a human is working. `loop tick` never picks it up, even with `ai-ready`, and never decays an `ai-suggested` issue carrying it. `doctor` and `fix labels` create it, and the dashboard shows it as its own `human` stage.

## 3.10.0

### Minor Changes

- c722512: Merged after 3.9.0 under semantic-release and not shipped yet:
  
  - `doctor`: a repo with no CI can opt out of the CI runs check with `ci: false` (#443).
  - `labels`: a `security` label, exempt from `ai-suggested` decay (#430).
  - `release-guard`: catch a `$var` or substitution dispatch with a redirect, comment or quoted value (#433).
  - `setup`: deny the remaining git exec escapes and refuse a symlinked `.gitignore` (#432).
  - `loop`: pass `--ignore-scripts` to the bun worktree install (#431).

## 3.9.0

Releases up to 3.9.0 were cut by semantic-release, which never wrote this file. Their notes are on [GitHub Releases](https://github.com/rtorcato/repo-ai/releases). From the next release on, Changesets writes each entry here, above this one.
