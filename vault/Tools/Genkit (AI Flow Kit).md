---
tags: [tool, brains, starter]
layer: Brains
upstream: genkit-ai/genkit
license: Apache-2.0
---

# Genkit (AI Flow Kit)

Open-source framework for AI apps and agents in TypeScript, Go and Python.

Layer: [[Brains]] · Official: [genkit-ai/genkit](https://github.com/genkit-ai/genkit) by Google / Firebase · Apache-2.0

## What it is

A full framework on top of models: typed flows, tools, prompts as files, structured output, RAG, agents with sessions and middleware, and a local Developer UI with traces and evaluations. One API across Gemini, Claude, OpenAI, Ollama and more.

## Its job in the swarm

The orchestrator brain. Each swarm agent becomes a flow with tools; the Developer UI shows every step.

## Install

```bash
npm install genkit @genkit-ai/google-genai && npm install -g genkit-cli
```

## Quick start

```ts
import { genkit, z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const ai = genkit({ plugins: [googleAI()], model: googleAI.model('gemini-flash-latest') });

export const researcher = ai.defineFlow(
  { name: 'researcher', inputSchema: z.string(), outputSchema: z.string() },
  async (topic) => (await ai.generate(`Research: ${topic}`)).text
);
```

## Tested

> [!success] Go and Python SDKs passed (3,043 Python tests)
> The Go SDK test suites for core, ai and genkit pass (11 packages ok). The Python SDK test suite for the core genkit package passes: 3,043 passed, 15 skipped, 0 failed. Tested on macOS (Apple Silicon), 2026-12-02.

## Wiring it in

1. Install genkit and a model plugin.
2. Define each agent as a flow; give it tools with defineTool.
3. Run `genkit start -- npx tsx src/index.ts` to open the Developer UI.
4. Serve flows over HTTP with @genkit-ai/express or Next.js.

## Works with

- [[Google Gen AI SDK for JS]] — The official TypeScript/JavaScript SDK for Gemini and Vertex AI.
- [[ADK Web]] — The Agent Development Kit developer UI: watch every agent, tool call and event live.
- [[Langfuse]] — Open-source tracing for every step, token and dollar of every run.
- [[promptfoo]] — Tests and red-teams your prompts and agents before your users do.

## Live

<div data-widget="repo" data-slug="genkit"></div>

## Docs

- Official: https://genkit.dev
- Claude Code skill: `agentstack-genkit`
