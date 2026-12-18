[![npm](https://img.shields.io/npm/v/agnostic-agents?label=npm&color=blue)](https://www.npmjs.com/package/agnostic-agents) [![downloads](https://img.shields.io/npm/dy/agnostic-agents?label=downloads&color=brightgreen)](https://www.npmjs.com/package/agnostic-agents)

```
_____/\\\\\\\\\________/\\\\\\\\\\\\__/\\\\\_____/\\\_______/\\\\\__________/\\\\\\\\\\\____/\\\\\\\\\\\\\\\__/\\\\\\\\\\\________/\\\\\\\\\_
 ___/\\\\\\\\\\\\\____/\\\//////////__\/\\\\\\___\/\\\_____/\\\///\\\______/\\\/////////\\\_\///////\\\/////__\/////\\\///______/\\\////////__
  __/\\\/////////\\\__/\\\_____________\/\\\/\\\__\/\\\___/\\\/__\///\\\___\//\\\______\///________\/\\\___________\/\\\_______/\\\/___________
   _\/\\\_______\/\\\_\/\\\____/\\\\\\\_\/\\\//\\\_\/\\\__/\\\______\//\\\___\////\\\_______________\/\\\___________\/\\\______/\\\_____________
    _\/\\\\\\\\\\\\\\\_\/\\\___\/////\\\_\/\\\\//\\\\/\\\_\/\\\_______\/\\\______\////\\\____________\/\\\___________\/\\\_____\/\\\_____________
     _\/\\\/////////\\\_\/\\\_______\/\\\_\/\\\_\//\\\/\\\_\//\\\______/\\\__________\////\\\_________\/\\\___________\/\\\_____\//\\\____________
      _\/\\\_______\/\\\_\/\\\_______\/\\\_\/\\\__\//\\\\\\__\///\\\__/\\\_____/\\\______\//\\\________\/\\\___________\/\\\______\///\\\__________
       _\/\\\_______\/\\\_\//\\\\\\\\\\\\/__\/\\\___\//\\\\\____\///\\\\\/_____\///\\\\\\\\\\\/_________\/\\\________/\\\\\\\\\\\____\////\\\\\\\\\_
        _\///________\///___\////////////____\///_____\/////_______\/////_________\///////////___________\///________\///////////________\/////////__
_____/\\\\\\\\\________/\\\\\\\\\\\\__/\\\\\\\\\\\\\\\__/\\\\\_____/\\\__/\\\\\\\\\\\\\\\_____/\\\\\\\\\\\___
 ___/\\\\\\\\\\\\\____/\\\//////////__\/\\\///////////__\/\\\\\\___\/\\\_\///////\\\/////____/\\\/////////\\\_
  __/\\\/////////\\\__/\\\_____________\/\\\_____________\/\\\/\\\__\/\\\_______\/\\\________\//\\\______\///__
   _\/\\\_______\/\\\_\/\\\____/\\\\\\\_\/\\\\\\\\\\\_____\/\\\//\\\_\/\\\_______\/\\\_________\////\\\_________
    _\/\\\\\\\\\\\\\\\_\/\\\___\/////\\\_\/\\\///////______\/\\\\//\\\\/\\\_______\/\\\____________\////\\\______
     _\/\\\/////////\\\_\/\\\_______\/\\\_\/\\\_____________\/\\\_\//\\\/\\\_______\/\\\_______________\////\\\___
      _\/\\\_______\/\\\_\/\\\_______\/\\\_\/\\\_____________\/\\\__\//\\\\\\_______\/\\\________/\\\______\//\\\__
       _\/\\\_______\/\\\_\//\\\\\\\\\\\\/__\/\\\\\\\\\\\\\\\_\/\\\___\//\\\\\_______\/\\\_______\///\\\\\\\\\\\/___
        _\///________\///___\////////////____\///////////////__\///_____\/////________\///__________\///////////_____
```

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
| [labs](docs/packages/labs.md) | experimental modules, no stability guarantees |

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
