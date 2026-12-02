---
"@rtorcato/repo-ai": minor
---

`loop tier` and the tick's combined-reviewer path gain an opt-in `review.tier: "risk"` in `.repo-ai.json`: a PR gets one combined reviewer unless it touches a security-sensitive path or a `review.securityPaths` glob. The default `docs-only` rule is unchanged.
