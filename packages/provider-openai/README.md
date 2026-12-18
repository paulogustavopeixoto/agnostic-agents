# @agnostic-agents/provider-openai

[![npm](https://img.shields.io/npm/v/@agnostic-agents/provider-openai/next?label=next&color=blue)](https://www.npmjs.com/package/@agnostic-agents/provider-openai) ![node](https://img.shields.io/badge/node-%3E%3D22-brightgreen)

OpenAI and DeepSeek provider adapters.

`OpenAIAdapter` and `DeepSeekAdapter` (DeepSeek uses the OpenAI SDK). Requires Node 22+.

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: `2.0.0-alpha`, published under the `next` tag.

## Install

```bash
npm install @agnostic-agents/provider-openai@next
```

## Usage

```js
const { OpenAIAdapter, DeepSeekAdapter } = require('@agnostic-agents/provider-openai');
const { Agent } = require('@agnostic-agents/agent');

const agent = new Agent(new OpenAIAdapter(process.env.OPENAI_API_KEY), { name: 'assistant' });
```

## Package facts

- Node: `>=22`
- Depends on: `@agnostic-agents/core`
- External dependencies: `openai`

## Exports (2)

`DeepSeekAdapter`, `OpenAIAdapter`

## More

[Architecture](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/architecture.md) · [Migration from 1.x](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/migration-v2.md) · [All packages](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/README.md#packages)

MIT licensed.
