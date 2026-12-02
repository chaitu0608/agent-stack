---
name: agentstack-gitleaks
description: Use Gitleaks (Catches API keys and secrets before they land in a commit.) when the task needs the guards layer of an agent swarm. Covers install, quick start and wiring.
---

# Gitleaks

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/gitleaks/gitleaks (MIT).

## When to use

The leak guard. Agents commit a lot; Gitleaks blocks any commit that contains a key. Every mirror in this stack runs it in CI.

## Install

```bash
brew install gitleaks
```

## Minimal working example

```bash
gitleaks git -v                 # scan this repo's history
gitleaks dir -v ./ --redact     # scan files
gitleaks git --report-path gitleaks-report.json
# pre-commit: add the gitleaks hook to .pre-commit-config.yaml
```

## Steps

1. brew install gitleaks (or Docker/binary).
2. Scan history once; rotate anything found.
3. Add a pre-commit hook.
4. Add the CI scan (see .github/workflows/secret-scan.yml in every mirror).

## Rules

- Check the official docs before relying on an API detail: https://github.com/gitleaks/gitleaks
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
