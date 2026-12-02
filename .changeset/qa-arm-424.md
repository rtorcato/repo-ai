---
'@rtorcato/repo-ai': minor
---

Add an opt-in QA review arm (#424). Set `qa: { enabled, paths, command }` in `.repo-ai.json`: a PR touching `paths` gets a third reviewer that runs the change in a throwaway fixture repo with a clean environment and sets `ai-ok-qa` or `ai-changes`; `merge-ready` then requires `ai-ok-qa`. Off by default.
