---
'@rtorcato/repo-ai': minor
---

Add `worktreeRoot` to `.repo-ai.json` (#441): where `loop worktree`, `guard`, `cleanup`, `reap` and the ai-loop skill put ai-* worktrees, with `{repo}` for the checkout name. `$AI_LOOP_WORKTREE_ROOT` and `--worktree-root` still win; unset keeps the sibling `<repo>-worktrees`.
