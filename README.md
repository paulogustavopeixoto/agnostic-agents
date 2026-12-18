# agnostic-agents

Provider-agnostic Node.js agent runtime (MIT). Agents, tools, memory, RAG, workflows and
governance on top of a small dependency-light core. Run it against cloud providers or fully
offline with a local model.

## Install

```bash
npm install agnostic-agents                       # everything, one import (meta package)
npm install @agnostic-agents/core @agnostic-agents/agent \
            @agnostic-agents/provider-openai-compatible   # minimal, offline-capable, no cloud SDK
```

## Quick start (local model, no API key)

```js
const { Agent } = require('@agnostic-agents/agent');
const { CompatibleChatAdapter } = require('@agnostic-agents/provider-openai-compatible');

const provider = new CompatibleChatAdapter({
  origin: 'http://localhost:11434',   // Ollama; also vLLM, llama.cpp server, LM Studio
  model: 'llama3.2',
  allowInsecureHttp: true,            // required for http:// origins
});
const agent = new Agent(provider, { name: 'local-agent' });
console.log(await agent.sendMessage('Hello'));
```

Full runnable version: [examples/local-ollama.js](examples/local-ollama.js). Cloud providers
(OpenAI, Anthropic, Gemini, Hugging Face, DeepSeek) have their own `@agnostic-agents/provider-*` package.

## Packages

| package | what it is |
|---|---|
| [core](docs/packages/core.md) | errors, Tool, runs, stores, events, policies, provider and vector contracts |
| [agent](docs/packages/agent.md) | Agent, memory, planner, orchestrator, workflow engine |
| [provider-openai-compatible](docs/packages/provider-openai-compatible.md) | any `/v1/chat/completions` server, keyless for local use |
| [provider-openai](docs/packages/provider-openai.md), [anthropic](docs/packages/provider-anthropic.md), [gemini](docs/packages/provider-gemini.md), [huggingface](docs/packages/provider-huggingface.md) | one cloud adapter each |
| [retrieval](docs/packages/retrieval.md), [store-pinecone](docs/packages/store-pinecone.md) | RAG and vector stores |
| [connectors](docs/packages/connectors.md) | MCP, OpenAPI, Postman, curl, plugins |
| [governance](docs/packages/governance.md) | approval, escalation, recovery and compensation policies, audit sinks |
| [coordination](docs/packages/coordination.md) | multi-agent coordination |
| [labs](docs/packages/labs.md) | experimental modules (not published) |

Architecture and dependency rules: [docs/architecture.md](docs/architecture.md).
Upgrading from 1.x: [docs/migration-v2.md](docs/migration-v2.md).
The previous long-form documentation is kept in [docs/archive/](docs/archive/).

## Development

```bash
npm install
npx jest --silent        # all packages + cross-package tests
npm run deps:report      # architecture rules (no cycles, core is a leaf, nothing requires labs)
npm run check:offline    # offline install set has no cloud SDK
```

MIT licensed. See [CHANGELOG.md](CHANGELOG.md).
