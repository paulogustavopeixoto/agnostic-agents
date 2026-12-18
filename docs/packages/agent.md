# @agnostic-agents/agent

Agent, memory, planner, orchestrator and workflow engine.

The `Agent` class with memory layers, the planner, the orchestrator (`Task`, `Orchestrator`) and the workflow engine (`Workflow`, `WorkflowRunner`, `DelegationRuntime`). Depends on `retrieval` and `connectors` because tasks can use RAG and MCP tools.

- Node: `>=20`
- Depends on: `@agnostic-agents/connectors`, `@agnostic-agents/core`, `@agnostic-agents/retrieval`
- External dependencies: `ajv`

```bash
npm install @agnostic-agents/agent
```

## Exports (20)

`Agent`, `AgentWorkflowStep`, `BaseLayerStore`, `DelegationContract`, `DelegationRuntime`, `EpisodicMemory`, `ExecutionGraph`, `FileLayerStore`, `InMemoryLayerStore`, `Memory`, `MissingInfoResolver`, `Orchestrator`, `PlanExecutor`, `PlanStep`, `Planner`, `ScopedLayerStore`, `Task`, `Workflow`, `WorkflowRunner`, `WorkflowStep`
