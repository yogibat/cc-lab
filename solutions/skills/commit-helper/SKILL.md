---
name: commit-helper
description: Write a clear git commit message and commit staged changes. Use when the user wants to commit or asks for a commit message.
---

When invoked:
1. Run `git status` and `git diff --staged` to see what is staged.
2. Summarize the change in ONE imperative sentence under 60 characters.
3. If the change is non-trivial, add a short body explaining *why*.
4. Run `git commit` with that message.
5. Show the result with `git log -1 --stat`.
