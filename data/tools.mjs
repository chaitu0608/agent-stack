// Agent Stack — tool catalogue. Curated and written by Chaitanya Dhamdhere.
// Each entry drives: the site note, the mirror's AGENT-STACK.md, the Claude Code skill
// and the local doctor check. Upstream projects keep their own licenses and authors.

export const OWNER = 'chaitu0608';
export const AUTHOR = 'Chaitanya Dhamdhere';

export const layers = [
  { id: 'brains', name: 'Brains', blurb: 'The models and frameworks that think: call Gemini, orchestrate flows, run pipelines.' },
  { id: 'memory', name: 'Memory', blurb: 'What lets a swarm stop starting from zero: project context, user memory, structured facts.' },
  { id: 'eyes', name: 'Eyes', blurb: 'How agents read the world: documents, websites and files of unknown type.' },
  { id: 'faces', name: 'Faces', blurb: 'How you see what agents are doing, and how agents show results as real UI.' },
  { id: 'hands', name: 'Hands', blurb: 'How agents act: code, issues, deploys, cloud resources, email and docs.' },
  { id: 'guards', name: 'Guards', blurb: 'How you keep a swarm safe: tests, red-teaming, tracing, sandboxing and secret scanning.' },
];

export const tools = [
  // ───────────── Brains ─────────────
  {
    slug: 'js-genai', repo: 'js-genai', upstream: 'googleapis/js-genai', name: 'Google Gen AI SDK for JS',
    org: 'Google', layer: 'brains', license: 'Apache-2.0',
    tagline: 'The official TypeScript/JavaScript SDK for Gemini and Vertex AI.',
    what: 'A thin, typed client for the Gemini API and Vertex AI. It covers text and multimodal generation, streaming, function calling, structured JSON output, embeddings, file uploads, context caching, image and video generation and the Live (real-time audio/video) API.',
    role: 'The lowest-level brain. Use it when one agent needs direct, dependency-light access to Gemini — inside a Next.js route, a worker, a CLI or a browser extension.',
    install: 'npm install @google/genai',
    lang: 'ts',
    quickstart: `import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const res = await ai.models.generateContent({
  model: 'gemini-flash-latest',
  contents: 'Plan three subtasks for researching vector databases.',
});
console.log(res.text);`,
    steps: ['Create an API key in Google AI Studio and export GEMINI_API_KEY.', 'Install @google/genai.', 'Call ai.models.generateContent / generateContentStream.', 'Add tools (function declarations) and responseSchema when the agent must act or return JSON.'],
    pairs: ['genkit', 'mem0', 'langfuse'],
    docs: 'https://googleapis.github.io/js-genai/',
    check: { cmd: 'npm ls -g @google/genai --depth=0', kind: 'npm-global', note: 'Usually a per-project dependency; marked optional.' },
  },
  {
    slug: 'genkit', repo: 'ai-flow-kit', upstream: 'genkit-ai/genkit', name: 'Genkit (AI Flow Kit)',
    org: 'Google / Firebase', layer: 'brains', license: 'Apache-2.0',
    tagline: 'Open-source framework for AI apps and agents in TypeScript, Go and Python.',
    what: 'A full framework on top of models: typed flows, tools, prompts as files, structured output, RAG, agents with sessions and middleware, and a local Developer UI with traces and evaluations. One API across Gemini, Claude, OpenAI, Ollama and more.',
    role: 'The orchestrator brain. Each swarm agent becomes a flow with tools; the Developer UI shows every step. My mirror is ai-flow-kit, with an 11-chapter guide.',
    install: 'npm install genkit @genkit-ai/google-genai && npm install -g genkit-cli',
    lang: 'ts',
    quickstart: `import { genkit, z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const ai = genkit({ plugins: [googleAI()], model: googleAI.model('gemini-flash-latest') });

export const researcher = ai.defineFlow(
  { name: 'researcher', inputSchema: z.string(), outputSchema: z.string() },
  async (topic) => (await ai.generate(\`Research: \${topic}\`)).text
);`,
    steps: ['Install genkit and a model plugin.', 'Define each agent as a flow; give it tools with defineTool.', 'Run `genkit start -- npx tsx src/index.ts` to open the Developer UI.', 'Serve flows over HTTP with @genkit-ai/express or Next.js.'],
    pairs: ['js-genai', 'adk-web', 'langfuse', 'promptfoo'],
    docs: 'https://genkit.dev',
    check: { cmd: 'genkit --version', kind: 'bin' },
  },
  {
    slug: 'genai-processors', repo: 'genai-processors', upstream: 'google-gemini/genai-processors', name: 'GenAI Processors',
    org: 'Google', layer: 'brains', license: 'Apache-2.0',
    tagline: 'Python library for async, parallel, streaming Gemini pipelines.',
    what: 'Everything is a Processor: an async function from a stream of content parts to a stream of parts. Processors compose with + (chain) and // (parallel), so you build real-time pipelines — live audio agents, research loops, multi-step generation — that stream end to end.',
    role: 'The pipeline brain. Use it when a swarm step must run sub-tasks in parallel or stream partial results between agents with low latency.',
    install: 'pip install genai-processors',
    lang: 'python',
    quickstart: `from genai_processors import content_api, processor
from genai_processors.core import genai_model

model = genai_model.GenaiModel(api_key=API_KEY, model_name="gemini-flash-latest")

# chain: preprocess -> model ; parallel branches with //
pipeline = my_preprocessor + model
async for part in pipeline(content_api.stream_content(["Summarise this"])):
    print(part.text, end="")`,
    steps: ['pip install genai-processors and set an API key.', 'Wrap each step as a Processor (or PartProcessor for per-part work).', 'Compose with + and //.', 'Feed a stream in and consume parts as they arrive.'],
    pairs: ['langextract', 'crawl4ai'],
    docs: 'https://github.com/google-gemini/genai-processors',
    check: { cmd: 'python3 -c "import genai_processors"', kind: 'py' },
  },
  // ───────────── Memory ─────────────
  {
    slug: 'conductor', repo: 'conductor', upstream: 'gemini-cli-extensions/conductor', name: 'Conductor',
    org: 'Google (Gemini CLI extensions)', layer: 'memory', license: 'Apache-2.0', starter: true,
    tagline: 'Spec-driven development: project context lives in the repo, so every agent starts out knowing it.',
    what: 'A Gemini CLI extension that writes your product vision, tech stack, workflow and style guides into a conductor/ folder, then plans work as tracks (spec + plan) and implements them task by task, checking off progress in Markdown that every future agent reads.',
    role: 'Long-term project memory. Every agent in the swarm reads conductor/ first, so nobody re-asks what the stack is or what was decided.',
    install: 'gemini extensions install https://github.com/gemini-cli-extensions/conductor',
    lang: 'bash',
    quickstart: `# inside your project, in Gemini CLI
/conductor:conductor-setup                  # write product, stack, workflow
/conductor:conductor-new-track "Add dark mode toggle"
/conductor:conductor-implement              # work the plan task by task
/conductor:conductor-status`,
    steps: ['Install Gemini CLI, then the extension.', 'Run setup once per repo and commit the conductor/ folder.', 'Open a track per feature; review the spec and plan.', 'Implement; progress is tracked in the plan file for the next agent.'],
    pairs: ['mem0', 'github-mcp-server', 'promptfoo'],
    docs: 'https://github.com/gemini-cli-extensions/conductor',
    check: { cmd: 'gemini extensions list', kind: 'gemini-ext', match: 'conductor' },
  },
  {
    slug: 'mem0', repo: 'mem0', upstream: 'mem0ai/mem0', name: 'Mem0',
    org: 'Mem0', layer: 'memory', license: 'Apache-2.0',
    tagline: 'A memory layer so agents remember users, decisions and past runs.',
    what: 'Extracts durable facts from conversations, stores them in a vector store (plus optional graph), deduplicates and updates them, and returns the relevant ones on search. Works self-hosted or as a managed platform, from Python, TypeScript or a CLI.',
    role: 'Episodic and user memory. Agents call add() after a run and search() before the next one, so preferences and decisions carry across sessions and across agents.',
    install: 'pip install mem0ai   # or: npm install mem0ai',
    lang: 'python',
    quickstart: `from mem0 import Memory

m = Memory()
m.add([{"role": "user", "content": "I deploy everything on Vercel."}], user_id="chaitanya")

hits = m.search("Where do I deploy?", user_id="chaitanya")
print(hits)`,
    steps: ['pip install mem0ai and set a model key (OpenAI by default, configurable to Gemini).', 'Call add() with messages and a user_id / agent_id / run_id.', 'Call search() before generating and inject hits into the prompt.', 'Choose a vector store (Qdrant, pgvector, Chroma…) for production.'],
    pairs: ['conductor', 'genkit', 'langextract'],
    docs: 'https://docs.mem0.ai',
    check: { cmd: 'python3 -c "import mem0"', kind: 'py' },
  },
  {
    slug: 'langextract', repo: 'langextract', upstream: 'google/langextract', name: 'LangExtract',
    org: 'Google', layer: 'memory', license: 'Apache-2.0',
    tagline: 'Turns messy text into structured data and links every field to its exact source span.',
    what: 'Give it a task description and a few examples; it chunks long documents, runs parallel extraction passes with Gemini (or other models) and returns entities with attributes and character offsets. It also renders an interactive HTML view to review the grounding.',
    role: 'Structured memory. Converts reports, transcripts and pages into verifiable facts that other agents can trust and cite.',
    install: 'pip install langextract',
    lang: 'python',
    quickstart: `import langextract as lx

result = lx.extract(
    text_or_documents=open("meeting.txt").read(),
    prompt_description="Extract decisions and owners.",
    examples=[lx.data.ExampleData(
        text="Ravi will ship the API by Friday.",
        extractions=[lx.data.Extraction("decision", "ship the API by Friday",
                                        attributes={"owner": "Ravi"})])],
    model_id="gemini-flash-latest",
)
lx.io.save_annotated_documents([result], output_name="out.jsonl")`,
    steps: ['pip install langextract and set LANGEXTRACT_API_KEY (Gemini key).', 'Write a prompt description and 1–3 high-quality examples.', 'Run lx.extract over text, files or URLs.', 'Review with lx.visualize and store results (e.g. in Mem0).'],
    pairs: ['markitdown', 'mem0', 'genai-processors'],
    docs: 'https://github.com/google/langextract',
    check: { cmd: 'python3 -c "import langextract"', kind: 'py' },
  },
  // ───────────── Eyes ─────────────
  {
    slug: 'markitdown', repo: 'markitdown', upstream: 'microsoft/markitdown', name: 'MarkItDown',
    org: 'Microsoft', layer: 'eyes', license: 'MIT', starter: true,
    tagline: 'Turns PDF, Word, Excel, PowerPoint, HTML, images and audio into clean Markdown.',
    what: 'A Python tool and library that converts many file formats to Markdown that keeps headings, lists, tables and links — the format LLMs read best. Ships a CLI, a Python API, plugins (e.g. OCR) and an MCP server.',
    role: 'The reading eye. Every file a user drops into the swarm goes through MarkItDown first, so agents get compact, structured text instead of binary blobs.',
    install: "pip install 'markitdown[all]'",
    lang: 'bash',
    quickstart: `markitdown report.pdf -o report.md

# or from Python
python - <<'PY'
from markitdown import MarkItDown
print(MarkItDown().convert("deck.pptx").text_content[:500])
PY`,
    steps: ["pip install 'markitdown[all]'.", 'Convert with the CLI or MarkItDown().convert().', 'Optionally run markitdown-mcp so agents can call it as a tool.', 'Feed the Markdown into LangExtract or your RAG index.'],
    pairs: ['magika', 'langextract', 'crawl4ai'],
    docs: 'https://github.com/microsoft/markitdown',
    check: { cmd: 'markitdown --version', kind: 'bin' },
  },
  {
    slug: 'crawl4ai', repo: 'crawl4ai', upstream: 'unclecode/crawl4ai', name: 'Crawl4AI',
    org: 'Crawl4AI community', layer: 'eyes', license: 'Apache-2.0',
    tagline: 'Open-source crawler that turns any website into LLM-ready Markdown.',
    what: 'An async, Playwright-based crawler with clean Markdown output, content filtering, structured extraction (CSS or LLM), deep crawling, sessions, proxies and a Docker server with a REST API.',
    role: 'The web eye. A research agent hands it URLs and gets back clean Markdown or JSON to reason over.',
    install: 'pip install -U crawl4ai && crawl4ai-setup',
    lang: 'python',
    quickstart: `import asyncio
from crawl4ai import AsyncWebCrawler

async def main():
    async with AsyncWebCrawler() as crawler:
        r = await crawler.arun(url="https://example.com")
        print(r.markdown[:500])

asyncio.run(main())`,
    steps: ['pip install crawl4ai, then run crawl4ai-setup (installs the browser).', 'Use AsyncWebCrawler.arun for one page, arun_many or deep crawl for sites.', 'Add an extraction strategy for JSON output.', 'Respect robots.txt and site terms.'],
    pairs: ['markitdown', 'langextract', 'genai-processors'],
    docs: 'https://docs.crawl4ai.com',
    check: { cmd: 'crwl --help', kind: 'bin' },
  },
  {
    slug: 'magika', repo: 'magika', upstream: 'google/magika', name: 'Magika',
    org: 'Google', layer: 'eyes', license: 'Apache-2.0',
    tagline: 'AI file-type detection that knows what a file really is, even when the name lies.',
    what: 'A small deep-learning model that identifies 200+ content types in milliseconds on CPU, from a few KB of the file. Available as a Rust CLI, Python and JavaScript packages.',
    role: 'The triage eye. Before any agent opens an upload, Magika decides what it is and routes it — or rejects a disguised executable.',
    install: 'brew install magika   # or: pip install magika',
    lang: 'bash',
    quickstart: `magika -r ./uploads

# Python
python - <<'PY'
from magika import Magika
print(Magika().identify_path("invoice.pdf").output.label)
PY`,
    steps: ['Install the CLI or the Python/JS package.', 'Identify each upload before processing.', 'Route by label (pdf → MarkItDown, code → reviewer agent).', 'Block unexpected types (e.g. executables named .pdf).'],
    pairs: ['markitdown', 'gvisor'],
    docs: 'https://securityresearch.google/magika/',
    check: { cmd: 'magika --version', kind: 'bin' },
  },
  // ───────────── Faces ─────────────
  {
    slug: 'a2ui', repo: 'A2UI', upstream: 'google/A2UI', name: 'A2UI',
    org: 'Google', layer: 'faces', license: 'Apache-2.0',
    tagline: 'Generative UI: agents answer with real widgets instead of walls of text.',
    what: 'A protocol plus renderers (web, Flutter, others) and agent SDKs. The agent streams a declarative JSON description of components and data; the client renders them natively from a trusted catalogue, so generated UI stays safe.',
    role: 'The output face. Agents return forms, cards, tables and charts that the user can act on.',
    install: 'git clone https://github.com/chaitu0608/A2UI && see samples/',
    lang: 'json',
    quickstart: `{
  "surfaceUpdate": {
    "components": [
      { "id": "root", "component": { "Column": { "children": ["title", "ok"] } } },
      { "id": "title", "component": { "Text": { "text": "Deploy to production?" } } },
      { "id": "ok", "component": { "Button": { "label": "Deploy", "action": "deploy" } } }
    ]
  }
}`,
    steps: ['Pick a renderer for your client (Lit/web, Angular, Flutter…).', 'Give your agent the A2UI schema and component catalogue.', 'Stream surface updates from the agent.', 'Handle user actions back in the agent.'],
    pairs: ['a2a-inspector', 'adk-web', 'genkit'],
    docs: 'https://a2ui.org',
    check: null,
  },
  {
    slug: 'adk-web', repo: 'adk-web', upstream: 'google/adk-web', name: 'ADK Web',
    org: 'Google', layer: 'faces', license: 'Apache-2.0',
    tagline: 'The Agent Development Kit developer UI: watch every agent, tool call and event live.',
    what: 'An Angular app served by `adk web` that lets you chat with ADK agents, inspect each event, tool call and state change, view traces, and build eval sets.',
    role: 'The control-room face for ADK-based swarms: see which agent did what, in order, with inputs and outputs.',
    install: 'pip install google-adk',
    lang: 'bash',
    quickstart: `pip install google-adk
adk create my_agent       # scaffold an agent
adk web                   # opens the developer UI`,
    steps: ['pip install google-adk.', 'Create agents (adk create) in a folder.', 'Run adk web in the parent folder.', 'Use Events and Trace tabs to debug; save eval sets.'],
    pairs: ['a2a-inspector', 'genkit', 'langfuse'],
    docs: 'https://google.github.io/adk-docs/',
    check: { cmd: 'adk --version', kind: 'bin' },
  },
  {
    slug: 'a2a-inspector', repo: 'a2a-inspector', upstream: 'a2aproject/a2a-inspector', name: 'A2A Inspector',
    org: 'A2A Project (Linux Foundation)', layer: 'faces', license: 'Apache-2.0',
    tagline: 'Inspect, debug and validate A2A agents in your browser.',
    what: 'A web tool that connects to any Agent2Agent (A2A) server, shows its Agent Card, validates it against the spec, and lets you send messages and watch the raw JSON-RPC traffic.',
    role: 'The protocol face. When swarm agents talk over A2A, this is how you check each one speaks the protocol correctly.',
    install: 'docker run --rm -p 127.0.0.1:8080:8080 ghcr.io/a2aproject/a2a-inspector',
    lang: 'bash',
    quickstart: `docker run --rm -p 127.0.0.1:8080:8080 ghcr.io/a2aproject/a2a-inspector
# open http://127.0.0.1:8080 and paste your agent URL`,
    steps: ['Run the container (or go install the binary).', 'Open the UI and enter an A2A agent URL.', 'Check the Agent Card validation.', 'Send test messages and read the debug console.'],
    pairs: ['adk-web', 'a2ui'],
    docs: 'https://github.com/a2aproject/a2a-inspector',
    check: { cmd: 'docker image inspect ghcr.io/a2aproject/a2a-inspector', kind: 'docker' },
  },
  // ───────────── Hands ─────────────
  {
    slug: 'github-mcp-server', repo: 'github-mcp-server', upstream: 'github/github-mcp-server', name: 'GitHub MCP Server',
    org: 'GitHub', layer: 'hands', license: 'MIT',
    tagline: "GitHub's official MCP server: code, issues, PRs and Actions for your agents.",
    what: 'An MCP server exposing GitHub as tools: read and search code, manage issues and pull requests, review, read Actions runs and logs, security alerts and more. Run it remotely (hosted by GitHub) or locally via Docker or binary, with toolsets to limit scope.',
    role: 'The code hands. Agents open issues, push branches, review PRs and read CI logs through one scoped token.',
    install: 'docker pull ghcr.io/github/github-mcp-server',
    lang: 'json',
    quickstart: `{
  "mcpServers": {
    "github": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "-e", "GITHUB_PERSONAL_ACCESS_TOKEN",
               "-e", "GITHUB_TOOLSETS=repos,issues,pull_requests,actions",
               "ghcr.io/github/github-mcp-server"],
      "env": { "GITHUB_PERSONAL_ACCESS_TOKEN": "<fine-grained token>" }
    }
  }
}`,
    steps: ['Create a fine-grained token with only the repos and scopes the agent needs.', 'Add the server to your MCP client config (or use the remote URL).', 'Limit toolsets with GITHUB_TOOLSETS.', 'Use read-only mode for review agents.'],
    pairs: ['conductor', 'gitleaks', 'cloud-run-mcp'],
    docs: 'https://github.com/github/github-mcp-server',
    check: { cmd: 'docker image inspect ghcr.io/github/github-mcp-server', kind: 'docker' },
  },
  {
    slug: 'cloud-run-mcp', repo: 'cloud-run-mcp', upstream: 'GoogleCloudPlatform/cloud-run-mcp', name: 'Cloud Run MCP',
    org: 'Google Cloud', layer: 'hands', license: 'Apache-2.0',
    tagline: 'Lets agents deploy what they build straight to Cloud Run.',
    what: 'An MCP server with tools to deploy files or a local folder to Cloud Run, list services, read logs and manage projects. Installs as a Gemini CLI extension or any MCP client.',
    role: 'The ship hands. A builder agent finishes code, then deploys and checks logs without leaving the loop.',
    install: 'gemini extensions install https://github.com/GoogleCloudPlatform/cloud-run-mcp',
    lang: 'json',
    quickstart: `{
  "mcpServers": {
    "cloud-run": { "command": "npx", "args": ["-y", "@google-cloud/cloud-run-mcp"] }
  }
}`,
    steps: ['Install gcloud and run gcloud auth application-default login.', 'Add the MCP server (Gemini CLI extension or npx).', 'Ask the agent to deploy a folder; confirm project and region.', 'Use get_service_log to verify.'],
    pairs: ['gcloud-mcp', 'github-mcp-server', 'gvisor'],
    docs: 'https://github.com/GoogleCloudPlatform/cloud-run-mcp',
    check: { cmd: 'gcloud --version', kind: 'bin', note: 'Needs gcloud credentials.' },
  },
  {
    slug: 'gcloud-mcp', repo: 'gcloud-mcp', upstream: 'googleapis/gcloud-mcp', name: 'gcloud MCP',
    org: 'Google Cloud', layer: 'hands', license: 'Apache-2.0',
    tagline: 'Agents drive Google Cloud through the gcloud CLI in plain language.',
    what: 'MCP servers that let agents run gcloud commands (with deny lists for dangerous ones), plus observability and storage servers. Uses your local gcloud credentials.',
    role: 'The ops hands. Inspect projects, IAM, logs and resources by asking, with guardrails on destructive commands.',
    install: 'npx -y @google-cloud/gcloud-mcp init --agent=gemini-cli',
    lang: 'json',
    quickstart: `{
  "mcpServers": {
    "gcloud": { "command": "npx", "args": ["-y", "@google-cloud/gcloud-mcp"] }
  }
}`,
    steps: ['Install and authenticate gcloud.', 'Run the init command for your agent or add the server config.', 'Review and extend the command deny list.', 'Start with read-only questions (list, describe, logs).'],
    pairs: ['cloud-run-mcp', 'langfuse'],
    docs: 'https://github.com/googleapis/gcloud-mcp',
    check: { cmd: 'gcloud --version', kind: 'bin' },
  },
  {
    slug: 'workspace', repo: 'workspace', upstream: 'gemini-cli-extensions/workspace', name: 'Google Workspace extension',
    org: 'Google (Gemini CLI extensions)', layer: 'hands', license: 'Apache-2.0',
    tagline: 'Gmail, Docs, Sheets, Slides, Chat and Calendar for your agents, from the terminal.',
    what: 'A Gemini CLI extension (MCP server) that signs in with your Google account and exposes Workspace as tools: search and draft mail, read and edit Docs and Sheets, create Slides, manage Calendar events and Chat messages.',
    role: 'The office hands. A reporting agent writes the weekly summary to Docs and drafts the email — you approve and send.',
    install: 'gemini extensions install https://github.com/gemini-cli-extensions/workspace',
    lang: 'bash',
    quickstart: `gemini extensions install https://github.com/gemini-cli-extensions/workspace
gemini
> summarise my unread mail from today and draft replies (don't send)`,
    steps: ['Install Gemini CLI and the extension.', 'Sign in when prompted (OAuth).', 'Ask for drafts, never auto-send.', 'Scope what the agent can touch.'],
    pairs: ['conductor', 'mem0'],
    docs: 'https://github.com/gemini-cli-extensions/workspace',
    check: { cmd: 'gemini extensions list', kind: 'gemini-ext', match: 'workspace' },
  },
  // ───────────── Guards ─────────────
  {
    slug: 'promptfoo', repo: 'promptfoo', upstream: 'promptfoo/promptfoo', name: 'promptfoo',
    org: 'Promptfoo', layer: 'guards', license: 'MIT', starter: true,
    tagline: 'Tests and red-teams your prompts and agents before your users do.',
    what: 'A CLI and library for declarative LLM evals: write test cases in YAML with assertions (contains, JSON schema, LLM-graded rubrics, cost, latency), compare models and prompts side by side, and run automated red-team scans for jailbreaks, prompt injection and data leaks. Runs in CI.',
    role: 'The test gate. No agent prompt or tool change ships until its promptfoo suite passes.',
    install: 'npx promptfoo@latest init',
    lang: 'yaml',
    quickstart: `# promptfooconfig.yaml
prompts: ["Summarise for a CTO: {{text}}"]
providers: ["google:gemini-flash-latest"]
tests:
  - vars: { text: "Our p95 latency doubled after the deploy." }
    assert:
      - type: icontains
        value: latency
      - type: llm-rubric
        value: "Is concise and actionable"
# run: npx promptfoo@latest eval && npx promptfoo@latest view`,
    steps: ['npx promptfoo@latest init in your project.', 'Add prompts, providers and tests with assertions.', 'Run eval and view; add to CI.', 'Run `promptfoo redteam setup` for security scans.'],
    pairs: ['langfuse', 'genkit', 'gitleaks'],
    docs: 'https://www.promptfoo.dev/docs/intro/',
    check: { cmd: 'npx --no-install promptfoo --version', kind: 'bin', note: 'Works through npx even if not installed globally.' },
  },
  {
    slug: 'langfuse', repo: 'langfuse', upstream: 'langfuse/langfuse', name: 'Langfuse',
    org: 'Langfuse (ClickHouse)', layer: 'guards', license: 'MIT core (ee/ excluded)',
    tagline: 'Open-source tracing for every step, token and dollar of every run.',
    what: 'An LLM engineering platform: traces and spans for every call, cost and latency dashboards, prompt management with versions, datasets and evaluations, and user feedback. Self-host with Docker or use the cloud; SDKs for Python and JS plus OpenTelemetry.',
    role: 'The flight recorder. Every agent call in the swarm is a span, so you can see where time and money went and replay failures.',
    install: 'git clone https://github.com/chaitu0608/langfuse && cd langfuse && docker compose up',
    lang: 'python',
    quickstart: `from langfuse import observe

@observe()
def plan(task: str) -> str:
    return call_model(task)   # nested calls become child spans

plan("Write release notes")   # set LANGFUSE_PUBLIC_KEY / SECRET_KEY / HOST`,
    steps: ['Run Langfuse (docker compose up) or create a cloud project.', 'Set LANGFUSE_PUBLIC_KEY, LANGFUSE_SECRET_KEY, LANGFUSE_HOST.', 'Decorate functions with @observe or use the OTel integration.', 'Build dashboards and evals from traces.'],
    pairs: ['promptfoo', 'genkit', 'adk-web'],
    docs: 'https://langfuse.com/docs',
    note: 'The mirror contains the MIT-licensed core only. The ee/ directories are under Langfuse\'s commercial Enterprise license, which forbids redistribution, so they are not included. Use the upstream repo for enterprise features.',
    check: { cmd: 'python3 -c "import langfuse"', kind: 'py' },
  },
  {
    slug: 'gvisor', repo: 'gvisor', upstream: 'google/gvisor', name: 'gVisor',
    org: 'Google', layer: 'guards', license: 'Apache-2.0',
    tagline: 'An application kernel: agent-written code runs isolated from your machine.',
    what: 'gVisor implements the Linux system-call surface in a memory-safe user-space kernel (the Sentry). Containers run with runsc instead of runc, so code that escapes the app still hits gVisor, not your host kernel. Used by Cloud Run and GKE Sandbox.',
    role: 'The sandbox. Any code an agent writes or downloads runs under runsc before it touches anything real.',
    install: '# Linux: install runsc from https://gvisor.dev/docs/user_guide/install/',
    lang: 'bash',
    quickstart: `sudo runsc install            # registers the runtime with Docker
sudo systemctl restart docker
docker run --rm --runtime=runsc python:3.12 \\
  python -c "print('hello from the sandbox')"`,
    steps: ['Install runsc on a Linux host.', 'Register it as a Docker runtime.', 'Run agent code with --runtime=runsc, no host mounts, no network if possible.', 'On macOS, use a Linux VM.'],
    pairs: ['magika', 'cloud-run-mcp'],
    docs: 'https://gvisor.dev/docs/',
    check: { cmd: 'runsc --version', kind: 'bin', note: 'Linux only.' },
  },
  {
    slug: 'gitleaks', repo: 'gitleaks', upstream: 'gitleaks/gitleaks', name: 'Gitleaks',
    org: 'Gitleaks', layer: 'guards', license: 'MIT',
    tagline: 'Catches API keys and secrets before they land in a commit.',
    what: 'A fast scanner for hard-coded secrets in git history, directories or stdin, with 150+ built-in rules, custom rules in TOML, baselines and allowlists. Runs as a pre-commit hook, in CI, or as a one-off scan.',
    role: 'The leak guard. Agents commit a lot; Gitleaks blocks any commit that contains a key. Every mirror in this stack runs it in CI.',
    install: 'brew install gitleaks',
    lang: 'bash',
    quickstart: `gitleaks git -v                 # scan this repo's history
gitleaks dir -v ./ --redact     # scan files
gitleaks git --report-path gitleaks-report.json
# pre-commit: add the gitleaks hook to .pre-commit-config.yaml`,
    steps: ['brew install gitleaks (or Docker/binary).', 'Scan history once; rotate anything found.', 'Add a pre-commit hook.', 'Add the CI scan (see .github/workflows/secret-scan.yml in every mirror).'],
    pairs: ['github-mcp-server', 'promptfoo'],
    docs: 'https://github.com/gitleaks/gitleaks',
    check: { cmd: 'gitleaks version', kind: 'bin' },
  },
];

export const starterPack = ['conductor', 'markitdown', 'promptfoo', 'genkit', 'gitleaks'];

export const myProjects = [
  {
    repo: 'ai-flow-kit',
    name: 'AI Flow Kit',
    blurb: 'Multi-language AI app framework (TypeScript, Go, Python) with an 11-chapter documentation set I wrote: concepts, architecture, every SDK, CLI, plugins, deployment.',
  },
  {
    repo: 'agent-stack',
    name: 'Agent Stack',
    blurb: 'This site: the swarm architecture guide, the doctor CLI that reports live connections, the Claude Code skills and the activity dashboard.',
  },
];
