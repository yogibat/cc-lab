# cc-lab — Claude Code hands-on labs

A throwaway sandbox for four ~30-minute, build-it-yourself labs on the advanced
features of [Claude Code](https://docs.claude.com/en/docs/claude-code):

| Lab | You build | The idea |
|-----|-----------|----------|
| **01 · Skills** | a `commit-helper` skill | a recipe card Claude reads off the shelf |
| **02 · MCP** | a filesystem MCP server | the power outlets that give Claude new tools |
| **03 · Hooks** | a `PreToolUse` guard | deterministic tripwires on Claude's actions |
| **04 · Subagents** | a `code-reviewer` | a specialist coworker with its own context |

> 📖 **Read the labs:** **https://yogibat.github.io/cc-lab/**
> Each lab is self-contained — open it, follow the numbered steps, tick them off.

This repo is the *substrate*: a small (deliberately buggy) sample app to point
Claude at, plus a git history to commit into. You build the skill / server /
hook / subagent yourself during each lab — that's the learning. Stuck? The
[`solutions/`](./solutions) folder has the finished versions as an answer key.

## Quickstart

```bash
# clone into a predictable spot the labs refer to
git clone https://github.com/yogibat/cc-lab.git ~/cc-lab
cd ~/cc-lab

# start Claude Code here
claude
```

Then open the labs and follow along: **https://yogibat.github.io/cc-lab/**

## The sample app

A tiny inventory CLI you can run, and that the code-reviewer subagent will
critique:

```bash
python -m inventory.cli total
python -m inventory.cli average
python -m inventory.cli low-stock --threshold 10
python -m pytest          # optional, if pytest is installed
```

`inventory/store.py` ships with a few **deliberate** issues (a mutable default
argument, an empty-store divide-by-zero, an off-by-one in `low_stock`, an
unvalidated discount). Don't fix them up front — letting your subagent find
them is the point of lab 04.

## What you'll create (and where)

Nothing below ships in this repo — you build each one during its lab:

- `~/.claude/skills/commit-helper/SKILL.md` — the skill (lab 01)
- `.mcp.json` — the MCP server entry (lab 02)
- `.claude/settings.json` + `.claude/hooks/guard.sh` — the hook (lab 03)
- `.claude/agents/code-reviewer.md` — the subagent (lab 04)

## Part of the Claude Star Program

These labs extend the Claude Star Program Day-1 curriculum. Free to use, fork,
and adapt for your own workshops.
