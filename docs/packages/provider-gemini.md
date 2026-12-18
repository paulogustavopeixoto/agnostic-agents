# @agnostic-agents/provider-gemini

[![npm](https://img.shields.io/npm/v/@agnostic-agents/provider-gemini/next?label=next&color=blue)](https://www.npmjs.com/package/@agnostic-agents/provider-gemini) ![node](https://img.shields.io/badge/node-%3E%3D22-brightgreen)

Google Gemini provider adapter.

`GeminiAdapter` on the `@google/genai` SDK. Requires Node 22+. SDK retries are disabled so `RetryManager` owns them.

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: `2.0.0-alpha`, published under the `next` tag.

## Install

```bash
npm install @agnostic-agents/provider-gemini@next
```

## Usage

```js
const { GeminiAdapter } = require('@agnostic-agents/provider-gemini');
const { Agent } = require('@agnostic-agents/agent');

const agent = new Agent(new GeminiAdapter(process.env.GEMINI_API_KEY), { name: 'assistant' });
```

## Package facts

- Node: `>=22`
- Depends on: `@agnostic-agents/core`
- External dependencies: `@google/genai`

## Exports (1)

`GeminiAdapter`

## More

[Architecture](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/architecture.md) · [Migration from 1.x](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/migration-v2.md) · [All packages](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/README.md#packages)

MIT licensed.
