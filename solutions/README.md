# solutions — the answer key

Finished versions of everything you build in the labs. Use these only if you
get stuck, or to check your work afterwards. Copy them into place:

```bash
# lab 01 · skill  (personal scope)
mkdir -p ~/.claude/skills/commit-helper
cp solutions/skills/commit-helper/SKILL.md ~/.claude/skills/commit-helper/

# lab 03 · hook
mkdir -p .claude/hooks
cp solutions/hooks/guard.sh .claude/hooks/ && chmod +x .claude/hooks/guard.sh
cp solutions/hooks/settings.json .claude/settings.json

# lab 04 · subagent
mkdir -p .claude/agents
cp solutions/agents/code-reviewer.md .claude/agents/
```

For **lab 02 (MCP)** there's no file to copy — it's one command:

```bash
claude mcp add --scope project --transport stdio fs -- \
  npx -y @modelcontextprotocol/server-filesystem ~/cc-lab
```

Then start a fresh `claude` session, approve the project server, and run `/mcp`.
