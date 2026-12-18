# @agnostic-agents/provider-anthropic

[![npm](https://img.shields.io/npm/v/@agnostic-agents/provider-anthropic/next?label=next&color=blue)](https://www.npmjs.com/package/@agnostic-agents/provider-anthropic) ![node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

Anthropic provider adapter.

`AnthropicAdapter`. The default model is `claude-sonnet-5-5`.

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: `2.0.0-alpha`, published under the `next` tag.

## Install

```bash
npm install @agnostic-agents/provider-anthropic@next
```

## Usage

```js
const { AnthropicAdapter } = require('@agnostic-agents/provider-anthropic');
const { Agent } = require('@agnostic-agents/agent');

const agent = new Agent(new AnthropicAdapter(process.env.ANTHROPIC_API_KEY), { name: 'assistant' });
```

## Package facts

- Node: `>=20`
- Depends on: `@agnostic-agents/core`
- External dependencies: `@anthropic-ai/sdk`

## Exports (1)

`AnthropicAdapter`

## More

[Architecture](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/architecture.md) · [Migration from 1.x](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/migration-v2.md) · [All packages](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/README.md#packages)

MIT licensed.
