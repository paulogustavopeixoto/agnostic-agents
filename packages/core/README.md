# @agnostic-agents/core

[![npm](https://img.shields.io/npm/v/@agnostic-agents/core/next?label=next&color=blue)](https://www.npmjs.com/package/@agnostic-agents/core) ![node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

Foundation: errors, Tool base, runs, stores, events, policies, provider and vector contracts.

The foundation every other package builds on. It depends on no other `@agnostic-agents` package (enforced in CI). Holds the error types, the `Tool` base class and validator, `Run` and its stores, the event bus, policies and budgets, memory controllers, the bounded HTTP client, and the provider and vector contracts (`BaseProvider`, `EmbeddingContract`, `VectorContract`, `FallbackRouter`, `GuardedProvider`).

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: `2.0.0-alpha`, published under the `next` tag.

## Install

```bash
npm install @agnostic-agents/core@next
```

## Usage

```js
const { Tool, Run, InMemoryRunStore, ToolPolicy } = require('@agnostic-agents/core');
```

## Package facts

- Node: `>=20`
- Depends on: no other @agnostic-agents package
- External dependencies: `ajv`

## Exports (76)

`AdapterCapabilityError`, `AdaptiveRetryPolicy`, `AgentError`, `ApprovalInbox`, `ApprovalRequiredError`, `ApprovalSigner`, `BaseJobStore`, `BaseProvider`, `BaseRunStore`, `BoundedHttpClient`, `ConfidencePolicy`, `ConsoleDebugSink`, `ContextWindow`, `DistributedRunEnvelope`, `EvalHarness`, `EventBus`, `EvidenceGraph`, `ExecutionIdentity`, `ExtensionHost`, `FallbackRouter`, `FileJobStore`, `FileRunLock`, `FileRunStore`, `GovernanceHooks`, `GuardedProvider`, `InMemoryJobStore`, `InMemoryRunLock`, `InMemoryRunStore`, `InvalidToolCallError`, `LearningLoop`, `MemoryAccessController`, `MemoryConflictResolver`, `MemoryProvenanceLedger`, `MemoryRetentionPolicy`, `ProviderCatalog`, `RetryManager`, `Run`, `RunBudget`, `RunCancelledError`, `RunInspector`, `RunNotFoundError`, `RunPausedError`, `RuntimeEventRedactor`, `SchemaSafety`, `ScopedRunStore`, `Tool`, `ToolExecutionError`, `ToolNotFoundError`, `ToolPolicy`, `ToolPolicyError`, `ToolValidator`, `TraceSerializer`, `anthropicMessages`, `chunkText`, `commonMessages`, `completionState`, `createConsoleAskUser`, `defaultRunLock`, `encodeBase64`, `filterTree`, `geminiMessages`, `ids`, `invoke`, `invokeWithDeadline`, `iterateWithControl`, `limit`, `metadata`, `namespace`, `normalizeEmbeddingBatch`, `readJson`, `recordPath`, `records`, `repairJsonOutput`, `timeout`, `vector`, `writeJson`

## More

[Architecture](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/architecture.md) · [Migration from 1.x](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/migration-v2.md) · [All packages](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/README.md#packages)

MIT licensed.
