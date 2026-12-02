---
tags: [tool, guards]
layer: Guards
upstream: google/gvisor
license: Apache-2.0
---

# gVisor

An application kernel: agent-written code runs isolated from your machine.

Layer: [[Guards]] · Official: [google/gvisor](https://github.com/google/gvisor) by Google · Apache-2.0

## What it is

gVisor implements the Linux system-call surface in a memory-safe user-space kernel (the Sentry). Containers run with runsc instead of runc, so code that escapes the app still hits gVisor, not your host kernel. Used by Cloud Run and GKE Sandbox.

## Its job in the swarm

The sandbox. Any code an agent writes or downloads runs under runsc before it touches anything real.

## Install

```bash
# Linux: install runsc from https://gvisor.dev/docs/user_guide/install/
```

## Quick start

```bash
sudo runsc install            # registers the runtime with Docker
sudo systemctl restart docker
docker run --rm --runtime=runsc python:3.12 \
  python -c "print('hello from the sandbox')"
```

## Tested

> [!success] Partly tested: Linux and Bazel needed
> gVisor is a Linux sandbox built with Bazel. On macOS, the portable Go packages were tested: `bitmap`, `atomicbitops`, `sync` and `log` pass. `buffer`, `sync/atomicptrmap` and `sync/seqatomic` depend on code that Bazel generates at build time, so they cannot build with plain `go test` on master. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. Install runsc on a Linux host.
2. Register it as a Docker runtime.
3. Run agent code with --runtime=runsc, no host mounts, no network if possible.
4. On macOS, use a Linux VM.

## Works with

- [[Magika]] — AI file-type detection that knows what a file really is, even when the name lies.
- [[Cloud Run MCP]] — Lets agents deploy what they build straight to Cloud Run.

## Live

<div data-widget="repo" data-slug="gvisor"></div>

## Docs

- Official: https://gvisor.dev/docs/
- Claude Code skill: `agentstack-gvisor`
