---
name: agentstack-a2a-inspector
description: Use A2A Inspector (Inspect, debug and validate A2A agents in your browser.) when the task needs the faces layer of an agent swarm. Covers install, quick start and wiring.
---

# A2A Inspector

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/a2aproject/a2a-inspector (Apache-2.0).

## When to use

The protocol face. When swarm agents talk over A2A, this is how you check each one speaks the protocol correctly.

## Install

```bash
docker run --rm -p 127.0.0.1:8080:8080 ghcr.io/a2aproject/a2a-inspector
```

## Minimal working example

```bash
docker run --rm -p 127.0.0.1:8080:8080 ghcr.io/a2aproject/a2a-inspector
# open http://127.0.0.1:8080 and paste your agent URL
```

## Steps

1. Run the container (or go install the binary).
2. Open the UI and enter an A2A agent URL.
3. Check the Agent Card validation.
4. Send test messages and read the debug console.

## Rules

- Check the official docs before relying on an API detail: https://github.com/a2aproject/a2a-inspector
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
