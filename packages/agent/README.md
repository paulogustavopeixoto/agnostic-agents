# @agnostic-agents/agent

[![npm](https://img.shields.io/npm/v/@agnostic-agents/agent/next?label=next&color=blue)](https://www.npmjs.com/package/@agnostic-agents/agent) ![node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

Agent, memory, planner, orchestrator and workflow engine.

The `Agent` class with memory layers, the planner, the orchestrator (`Task`, `Orchestrator`) and the workflow engine (`Workflow`, `WorkflowRunner`, `DelegationRuntime`). Depends on `retrieval` and `connectors` because tasks can use RAG and MCP tools.

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: `2.0.0-alpha`, published under the `next` tag.

## Install

```bash
npm install @agnostic-agents/agent@next
```

## Usage

```js
const { Agent } = require('@agnostic-agents/agent');
const { CompatibleChatAdapter } = require('@agnostic-agents/provider-openai-compatible');

const provider = new CompatibleChatAdapter({ origin: 'http://localhost:11434', model: 'llama3.2', allowInsecureHttp: true });
const agent = new Agent(provider, { name: 'local-agent' });
console.log(await agent.sendMessage('Hello'));
```

## Package facts

- Node: `>=20`
- Depends on: `@agnostic-agents/connectors`, `@agnostic-agents/core`, `@agnostic-agents/retrieval`
- External dependencies: `ajv`

## Exports (20)

`Agent`, `AgentWorkflowStep`, `BaseLayerStore`, `DelegationContract`, `DelegationRuntime`, `EpisodicMemory`, `ExecutionGraph`, `FileLayerStore`, `InMemoryLayerStore`, `Memory`, `MissingInfoResolver`, `Orchestrator`, `PlanExecutor`, `PlanStep`, `Planner`, `ScopedLayerStore`, `Task`, `Workflow`, `WorkflowRunner`, `WorkflowStep`

## More

[Architecture](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/architecture.md) · [Migration from 1.x](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/migration-v2.md) · [All packages](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/README.md#packages)

MIT licensed.
