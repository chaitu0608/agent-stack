---
name: agentstack-gvisor
description: Use gVisor (An application kernel - agent-written code runs isolated from your machine.) when the task needs the guards layer of an agent swarm. Covers install, quick start and wiring.
---

# gVisor

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/google/gvisor (Apache-2.0).

## When to use

The sandbox. Any code an agent writes or downloads runs under runsc before it touches anything real.

## Install

```bash
# Linux: install runsc from https://gvisor.dev/docs/user_guide/install/
```

## Minimal working example

```bash
sudo runsc install            # registers the runtime with Docker
sudo systemctl restart docker
docker run --rm --runtime=runsc python:3.12 \
  python -c "print('hello from the sandbox')"
```

## Steps

1. Install runsc on a Linux host.
2. Register it as a Docker runtime.
3. Run agent code with --runtime=runsc, no host mounts, no network if possible.
4. On macOS, use a Linux VM.

## Rules

- Check the official docs before relying on an API detail: https://gvisor.dev/docs/
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
