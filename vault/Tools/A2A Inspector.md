---
tags: [tool, faces]
layer: Faces
upstream: a2aproject/a2a-inspector
license: Apache-2.0
---

# A2A Inspector

Inspect, debug and validate A2A agents in your browser.

Layer: [[Faces]] · Official: [a2aproject/a2a-inspector](https://github.com/a2aproject/a2a-inspector) by A2A Project (Linux Foundation) · Apache-2.0

## What it is

A web tool that connects to any Agent2Agent (A2A) server, shows its Agent Card, validates it against the spec, and lets you send messages and watch the raw JSON-RPC traffic.

## Its job in the swarm

The protocol face. When swarm agents talk over A2A, this is how you check each one speaks the protocol correctly.

## Install

```bash
docker run --rm -p 127.0.0.1:8080:8080 ghcr.io/a2aproject/a2a-inspector
```

## Quick start

```bash
docker run --rm -p 127.0.0.1:8080:8080 ghcr.io/a2aproject/a2a-inspector
# open http://127.0.0.1:8080 and paste your agent URL
```

## Tested

> [!success] All tests passed
> `go build ./...` and `go test ./...` pass: all 10 Go test packages (validate, trust, traffic, server and the rest) report ok. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. Run the container (or go install the binary).
2. Open the UI and enter an A2A agent URL.
3. Check the Agent Card validation.
4. Send test messages and read the debug console.

## Works with

- [[ADK Web]] — The Agent Development Kit developer UI: watch every agent, tool call and event live.
- [[A2UI]] — Generative UI: agents answer with real widgets instead of walls of text.

## Live

<div data-widget="repo" data-slug="a2a-inspector"></div>

## Docs

- Official: https://github.com/a2aproject/a2a-inspector
- Claude Code skill: `agentstack-a2a-inspector`
