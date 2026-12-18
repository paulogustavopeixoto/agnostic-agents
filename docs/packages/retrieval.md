# @agnostic-agents/retrieval

[![npm](https://img.shields.io/npm/v/@agnostic-agents/retrieval/next?label=next&color=blue)](https://www.npmjs.com/package/@agnostic-agents/retrieval) ![node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

RAG, retrievers and local, file, pgvector and Qdrant vector stores.

RAG, retrievers and the vector stores that need no SDK: local, file, pgvector and Qdrant.

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: `2.0.0-alpha`, published under the `next` tag.

## Install

```bash
npm install @agnostic-agents/retrieval@next
```

## Usage

```js
const { RAG, LocalVectorStore, FileVectorStore, ScopedVectorStore } = require('@agnostic-agents/retrieval');
```

## Package facts

- Node: `>=20`
- Depends on: `@agnostic-agents/core`
- External dependencies: none

## Exports (9)

`BaseRetriever`, `FileVectorStore`, `LocalVectorStore`, `PgVectorStore`, `QdrantVectorStore`, `RAG`, `ScopedRetriever`, `ScopedVectorStore`, `VectorStoreRetriever`

## More

[Architecture](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/architecture.md) · [Migration from 1.x](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/migration-v2.md) · [All packages](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/README.md#packages)

MIT licensed.
