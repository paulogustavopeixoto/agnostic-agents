# @agnostic-agents/store-pinecone

[![npm](https://img.shields.io/npm/v/@agnostic-agents/store-pinecone/next?label=next&color=blue)](https://www.npmjs.com/package/@agnostic-agents/store-pinecone) ![node](https://img.shields.io/badge/node-%3E%3D22-brightgreen)

Pinecone vector store.

`PineconeVectorStore` and `PineconeManager`. Separate so `retrieval` carries no cloud SDK. Requires Node 22+.

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: `2.0.0-alpha`, published under the `next` tag.

## Install

```bash
npm install @agnostic-agents/store-pinecone@next
```

## Usage

```js
const { PineconeVectorStore, PineconeManager } = require('@agnostic-agents/store-pinecone');
```

## Package facts

- Node: `>=22`
- Depends on: `@agnostic-agents/core`
- External dependencies: `@pinecone-database/pinecone`

## Exports (2)

`PineconeManager`, `PineconeVectorStore`

## More

[Architecture](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/architecture.md) · [Migration from 1.x](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/migration-v2.md) · [All packages](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/README.md#packages)

MIT licensed.
