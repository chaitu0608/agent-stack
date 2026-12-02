---
tags: [tool, brains]
layer: Brains
upstream: googleapis/js-genai
mirror: chaitu0608/js-genai
license: Apache-2.0
---

# Google Gen AI SDK for JS

The official TypeScript/JavaScript SDK for Gemini and Vertex AI.

Layer: [[Brains]] · Mirror: [chaitu0608/js-genai](https://github.com/chaitu0608/js-genai) · Upstream: [googleapis/js-genai](https://github.com/googleapis/js-genai) by Google · Apache-2.0

## What it is

A thin, typed client for the Gemini API and Vertex AI. It covers text and multimodal generation, streaming, function calling, structured JSON output, embeddings, file uploads, context caching, image and video generation and the Live (real-time audio/video) API.

## Its job in the swarm

The lowest-level brain. Use it when one agent needs direct, dependency-light access to Gemini — inside a Next.js route, a worker, a CLI or a browser extension.

## Install

```bash
npm install @google/genai
```

## Quick start

```ts
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const res = await ai.models.generateContent({
  model: 'gemini-flash-latest',
  contents: 'Plan three subtasks for researching vector databases.',
});
console.log(res.text);
```

## Wiring it in

1. Create an API key in Google AI Studio and export GEMINI_API_KEY.
2. Install @google/genai.
3. Call ai.models.generateContent / generateContentStream.
4. Add tools (function declarations) and responseSchema when the agent must act or return JSON.

## Works with

- [[Genkit (AI Flow Kit)]] — Open-source framework for AI apps and agents in TypeScript, Go and Python.
- [[Mem0]] — A memory layer so agents remember users, decisions and past runs.
- [[Langfuse]] — Open-source tracing for every step, token and dollar of every run.

## Live

<div data-widget="repo" data-slug="js-genai"></div>

## Docs

- Official: https://googleapis.github.io/js-genai/
- Swarm guide in the mirror: [AGENT-STACK.md](https://github.com/chaitu0608/js-genai/blob/main/AGENT-STACK.md)
- Claude Code skill: `agentstack-js-genai`
