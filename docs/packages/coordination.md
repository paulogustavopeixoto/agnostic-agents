# @agnostic-agents/coordination

[![npm](https://img.shields.io/npm/v/@agnostic-agents/coordination/next?label=next&color=blue)](https://www.npmjs.com/package/@agnostic-agents/coordination) ![node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

Multi-agent coordination protocols.

Multi-agent coordination: critique protocol, role-aware planning, verification, disagreement resolution and the safety guard.

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: `2.0.0-alpha`, published under the `next` tag.

## Install

```bash
npm install @agnostic-agents/coordination@next
```

## Usage

```js
const { CritiqueProtocol, CoordinationLoop, TrustRegistry } = require('@agnostic-agents/coordination');
```

## Package facts

- Node: `>=20`
- Depends on: `@agnostic-agents/core`
- External dependencies: none

## Exports (17)

`CoordinationBenchmarkSuite`, `CoordinationDiagnostics`, `CoordinationLoop`, `CoordinationQualityTracker`, `CoordinationRoleContract`, `CoordinationSafetyGuard`, `CoordinationTrace`, `CritiqueProtocol`, `CritiqueSchemaRegistry`, `DecompositionAdvisor`, `DelegationBudget`, `DisagreementResolver`, `MultiPassVerificationEngine`, `RoleAwareCoordinationPlanner`, `SharedContextScope`, `TrustRegistry`, `VerificationStrategySelector`

## More

[Architecture](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/architecture.md) · [Migration from 1.x](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/migration-v2.md) · [All packages](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/README.md#packages)

MIT licensed.
