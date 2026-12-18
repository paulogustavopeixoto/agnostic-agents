# @agnostic-agents/provider-huggingface

[![npm](https://img.shields.io/npm/v/@agnostic-agents/provider-huggingface/next?label=next&color=blue)](https://www.npmjs.com/package/@agnostic-agents/provider-huggingface) ![node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

Hugging Face provider adapter.

`HFAdapter` on `@huggingface/inference` (`InferenceClient`).

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: `2.0.0-alpha`, published under the `next` tag.

## Install

```bash
npm install @agnostic-agents/provider-huggingface@next
```

## Usage

```js
const { HFAdapter } = require('@agnostic-agents/provider-huggingface');
const { Agent } = require('@agnostic-agents/agent');

const agent = new Agent(new HFAdapter(process.env.HUGGINGFACE_API_KEY), { name: 'assistant' });
```

## Package facts

- Node: `>=20`
- Depends on: `@agnostic-agents/core`
- External dependencies: `@huggingface/inference`

## Exports (1)

`HFAdapter`

## More

[Architecture](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/architecture.md) · [Migration from 1.x](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/migration-v2.md) · [All packages](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/README.md#packages)

MIT licensed.
