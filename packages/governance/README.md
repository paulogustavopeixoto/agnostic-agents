# @agnostic-agents/governance

[![npm](https://img.shields.io/npm/v/@agnostic-agents/governance/next?label=next&color=blue)](https://www.npmjs.com/package/@agnostic-agents/governance) ![node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

Governance: approval, escalation, recovery and compensation policy suites, policy packs and audit sinks.

Approval, escalation, recovery and compensation policy suites, policy packs, simulators and audit sinks. Depends on `core` only.

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: `2.0.0-alpha`, published under the `next` tag.

## Install

```bash
npm install @agnostic-agents/governance@next
```

## Usage

```js
const { PolicyPack, ApprovalEscalationPolicySuite, FileAuditSink } = require('@agnostic-agents/governance');
```

## Package facts

- Node: `>=20`
- Depends on: `@agnostic-agents/core`
- External dependencies: none

## Exports (22)

`ApprovalDecisionCache`, `ApprovalDelegationContract`, `ApprovalEscalationPolicySuite`, `AuditStitcher`, `CompensationPolicyPlanner`, `CoordinationPolicyGate`, `FileAuditSink`, `GovernanceRecordLedger`, `GovernanceTimeline`, `InterventionPolicyRegistry`, `PolicyAutonomyAttestation`, `PolicyDecisionReport`, `PolicyEvaluationRecord`, `PolicyLifecycleManager`, `PolicyPack`, `PolicyScopeResolver`, `PolicySimulator`, `PolicyTuningAdvisor`, `ProductionPolicyPack`, `RecoveryPolicyGate`, `WebhookEventSink`, `WebhookGovernanceAdapter`

## More

[Architecture](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/architecture.md) · [Migration from 1.x](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/migration-v2.md) · [All packages](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/README.md#packages)

MIT licensed.
