---
name: agentstack-genkit
description: Use Genkit (AI Flow Kit) (Open-source framework for AI apps and agents in TypeScript, Go and Python.) when the task needs the brains layer of an agent swarm. Covers install, quick start and wiring.
---

# Genkit (AI Flow Kit)

Written by Chaitanya Dhamdhere for Agent Stack. Upstream: https://github.com/genkit-ai/genkit (Apache-2.0).

## When to use

The orchestrator brain. Each swarm agent becomes a flow with tools; the Developer UI shows every step. My mirror is ai-flow-kit, with an 11-chapter guide.

## Install

```bash
npm install genkit @genkit-ai/google-genai && npm install -g genkit-cli
```

## Minimal working example

```ts
import { genkit, z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const ai = genkit({ plugins: [googleAI()], model: googleAI.model('gemini-flash-latest') });

export const researcher = ai.defineFlow(
  { name: 'researcher', inputSchema: z.string(), outputSchema: z.string() },
  async (topic) => (await ai.generate(`Research: ${topic}`)).text
);
```

## Steps

1. Install genkit and a model plugin.
2. Define each agent as a flow; give it tools with defineTool.
3. Run `genkit start -- npx tsx src/index.ts` to open the Developer UI.
4. Serve flows over HTTP with @genkit-ai/express or Next.js.

## Rules

- Check the official docs before relying on an API detail: https://genkit.dev
- Ask the user before any action that sends, deploys, deletes or spends money.
- Keep secrets in environment variables, never in code or commits.
