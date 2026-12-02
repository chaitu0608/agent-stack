---
tags: [tool, brains, starter]
layer: Brains
upstream: genkit-ai/genkit
mirror: chaitu0608/ai-flow-kit
license: Apache-2.0
---

# Genkit (AI Flow Kit)

Open-source framework for AI apps and agents in TypeScript, Go and Python.

Layer: [[Brains]] · Mirror: [chaitu0608/ai-flow-kit](https://github.com/chaitu0608/ai-flow-kit) · Upstream: [genkit-ai/genkit](https://github.com/genkit-ai/genkit) by Google / Firebase · Apache-2.0

## What it is

A full framework on top of models: typed flows, tools, prompts as files, structured output, RAG, agents with sessions and middleware, and a local Developer UI with traces and evaluations. One API across Gemini, Claude, OpenAI, Ollama and more.

## Its job in the swarm

The orchestrator brain. Each swarm agent becomes a flow with tools; the Developer UI shows every step. My mirror is ai-flow-kit, with an 11-chapter guide.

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
- Swarm guide in the mirror: [AGENT-STACK.md](https://github.com/chaitu0608/ai-flow-kit/blob/main/AGENT-STACK.md)
- Claude Code skill: `agentstack-genkit`
