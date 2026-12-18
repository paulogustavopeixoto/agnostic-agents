# @agnostic-agents/provider-openai-compatible

[![npm](https://img.shields.io/npm/v/@agnostic-agents/provider-openai-compatible/next?label=next&color=blue)](https://www.npmjs.com/package/@agnostic-agents/provider-openai-compatible) ![node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

Chat adapter for any OpenAI-compatible /v1/chat/completions endpoint.

`CompatibleChatAdapter` for any server speaking `/v1/chat/completions`: Ollama, vLLM, llama.cpp, LM Studio, Mistral, xAI. `apiKey` is optional, and `http://` origins need `allowInsecureHttp: true`. It has no SDK dependency, so it is the provider for fully offline setups.

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: `2.0.0-alpha`, published under the `next` tag.

## Install

```bash
npm install @agnostic-agents/provider-openai-compatible@next
```

## Usage

```js
const { CompatibleChatAdapter } = require('@agnostic-agents/provider-openai-compatible');

// Local server (Ollama, vLLM, llama.cpp, LM Studio): no API key
const local = new CompatibleChatAdapter({ origin: 'http://localhost:11434', model: 'llama3.2', allowInsecureHttp: true });

// Hosted service: https origin plus a key
const hosted = new CompatibleChatAdapter({ origin: 'https://api.mistral.ai', model: 'mistral-large-latest', apiKey: process.env.MISTRAL_API_KEY });
```

## Package facts

- Node: `>=20`
- Depends on: `@agnostic-agents/core`
- External dependencies: none

## Exports (3)

`CompatibleChatAdapter`, `MistralAdapter`, `XAIAdapter`

## More

[Architecture](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/architecture.md) · [Migration from 1.x](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/migration-v2.md) · [All packages](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/README.md#packages)

MIT licensed.
