#!/usr/bin/env bash
# PreToolUse hook for the Bash tool. Event JSON arrives on stdin.
input=$(cat)

# 1) Log every command Claude attempts.
echo "$input" >> "$HOME/cc-lab/.claude/bash-commands.log"

# 2) Block dangerous deletes. exit 2 = block; stderr is shown to Claude.
if echo "$input" | grep -q 'rm -rf'; then
  echo "BLOCKED by guard hook: 'rm -rf' is forbidden in this sandbox." >&2
  exit 2
fi

exit 0
