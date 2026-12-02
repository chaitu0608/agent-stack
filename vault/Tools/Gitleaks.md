---
tags: [tool, guards, starter]
layer: Guards
upstream: gitleaks/gitleaks
mirror: chaitu0608/gitleaks
license: MIT
---

# Gitleaks

Catches API keys and secrets before they land in a commit.

Layer: [[Guards]] · Mirror: [chaitu0608/gitleaks](https://github.com/chaitu0608/gitleaks) · Upstream: [gitleaks/gitleaks](https://github.com/gitleaks/gitleaks) by Gitleaks · MIT

## What it is

A fast scanner for hard-coded secrets in git history, directories or stdin, with 150+ built-in rules, custom rules in TOML, baselines and allowlists. Runs as a pre-commit hook, in CI, or as a one-off scan.

## Its job in the swarm

The leak guard. Agents commit a lot; Gitleaks blocks any commit that contains a key. Every mirror in this stack runs it in CI.

## Install

```bash
brew install gitleaks
```

## Quick start

```bash
gitleaks git -v                 # scan this repo's history
gitleaks dir -v ./ --redact     # scan files
gitleaks git --report-path gitleaks-report.json
# pre-commit: add the gitleaks hook to .pre-commit-config.yaml
```

## Wiring it in

1. brew install gitleaks (or Docker/binary).
2. Scan history once; rotate anything found.
3. Add a pre-commit hook.
4. Add the CI scan (see .github/workflows/secret-scan.yml in every mirror).

## Works with

- [[GitHub MCP Server]] — GitHub's official MCP server: code, issues, PRs and Actions for your agents.
- [[promptfoo]] — Tests and red-teams your prompts and agents before your users do.

## Live

<div data-widget="repo" data-slug="gitleaks"></div>

## Docs

- Official: https://github.com/gitleaks/gitleaks
- Swarm guide in the mirror: [AGENT-STACK.md](https://github.com/chaitu0608/gitleaks/blob/main/AGENT-STACK.md)
- Claude Code skill: `agentstack-gitleaks`
