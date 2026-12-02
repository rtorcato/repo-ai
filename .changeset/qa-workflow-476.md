---
'@rtorcato/repo-ai': minor
---

The `ai-loop-pickup` workflow now spawns the opt-in QA arm (#476). `loop tier --json` also reports `qa` and `qaCommand` from `.repo-ai.json`; when the arm applies, the workflow runs the QA reviewer only after code and security passed, passes `qa.command` into its prompt, and re-reviews on `ai-ok-qa` like the other arms. `reviewPrompt` takes an optional `qaCommand`.
