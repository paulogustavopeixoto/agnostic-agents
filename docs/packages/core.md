# @agnostic-agents/core

Foundation: errors, Tool base, runs, stores, events, policies, provider and vector contracts.

Everything else depends on this package and it depends on no other `@agnostic-agents` package (enforced in CI). Holds the error types, the `Tool` base class and validator, `Run` and its stores, the event bus, policies and budgets, memory controllers, bounded HTTP client, and the provider and vector contracts (`BaseProvider`, `EmbeddingContract`, `VectorContract`, `FallbackRouter`, `GuardedProvider`).

- Node: `>=20`
- Depends on: no other @agnostic-agents package
- External dependencies: `ajv`

```bash
npm install @agnostic-agents/core
```

## Exports (76)

`AdapterCapabilityError`, `AdaptiveRetryPolicy`, `AgentError`, `ApprovalInbox`, `ApprovalRequiredError`, `ApprovalSigner`, `BaseJobStore`, `BaseProvider`, `BaseRunStore`, `BoundedHttpClient`, `ConfidencePolicy`, `ConsoleDebugSink`, `ContextWindow`, `DistributedRunEnvelope`, `EvalHarness`, `EventBus`, `EvidenceGraph`, `ExecutionIdentity`, `ExtensionHost`, `FallbackRouter`, `FileJobStore`, `FileRunLock`, `FileRunStore`, `GovernanceHooks`, `GuardedProvider`, `InMemoryJobStore`, `InMemoryRunLock`, `InMemoryRunStore`, `InvalidToolCallError`, `LearningLoop`, `MemoryAccessController`, `MemoryConflictResolver`, `MemoryProvenanceLedger`, `MemoryRetentionPolicy`, `ProviderCatalog`, `RetryManager`, `Run`, `RunBudget`, `RunCancelledError`, `RunInspector`, `RunNotFoundError`, `RunPausedError`, `RuntimeEventRedactor`, `SchemaSafety`, `ScopedRunStore`, `Tool`, `ToolExecutionError`, `ToolNotFoundError`, `ToolPolicy`, `ToolPolicyError`, `ToolValidator`, `TraceSerializer`, `anthropicMessages`, `chunkText`, `commonMessages`, `completionState`, `createConsoleAskUser`, `defaultRunLock`, `encodeBase64`, `filterTree`, `geminiMessages`, `ids`, `invoke`, `invokeWithDeadline`, `iterateWithControl`, `limit`, `metadata`, `namespace`, `normalizeEmbeddingBatch`, `readJson`, `recordPath`, `records`, `repairJsonOutput`, `timeout`, `vector`, `writeJson`
