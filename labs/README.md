# @agnostic-agents/labs

[![npm](https://img.shields.io/npm/v/@agnostic-agents/labs/next?label=next&color=blue)](https://www.npmjs.com/package/@agnostic-agents/labs) ![node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

Experimental and rarely used modules (fleet, federation, proof, outcome, autonomy, certification kits, benchmarks). No stability guarantees between releases.

Experimental and rarely used modules: fleet, federation, proof, outcome, autonomy, certification kits, benchmark suites, enterprise models, learning and improvement loops. **No stability guarantees between releases.** The `agnostic-agents` meta package re-exports it for 1.x compatibility.

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: `2.0.0-alpha`, published under the `next` tag.

## Install

```bash
npm install @agnostic-agents/labs@next
```

## Usage

```js
const { FleetRolloutPlan, OutcomeScorecard } = require('@agnostic-agents/labs');
```

## Package facts

- Node: `>=20`
- Depends on: `@agnostic-agents/agent`, `@agnostic-agents/core`, `@agnostic-agents/governance`
- External dependencies: `ajv`

## Exports (192)

`AdaptationPolicyEnvelope`, `AdaptationRegressionGuard`, `AdaptiveDecisionLedger`, `AdaptiveGovernanceGate`, `AdaptiveRetryPolicy`, `AgentWorkflowStep`, `ApiEnvironmentAdapter`, `ApprovalDecisionCache`, `ApprovalDelegationContract`, `ApprovalEscalationPolicySuite`, `ApprovalInbox`, `ApprovalSigner`, `ArtifactCompatibilitySuite`, `ArtifactResolver`, `AssuranceGuardrail`, `AssuranceRecoveryPlanner`, `AssuranceReport`, `AssuranceSuite`, `AuditStitcher`, `AutonomyBenchmarkSuite`, `AutonomyBudget`, `AutonomyBudgetLedger`, `AutonomyDriftGuard`, `AutonomyEnvelope`, `AutonomyFleetSummary`, `AutonomyPolicyRegistry`, `AutonomyRolloutGuard`, `AutonomyStackComparator`, `AutonomyStackConfig`, `BackgroundJobScheduler`, `BaseEnvironmentAdapter`, `BaseJobStore`, `BaseRunStore`, `BranchQualityAnalyzer`, `BrowserEnvironmentAdapter`, `CapabilityRouter`, `CertificationKit`, `CompatibilitySummary`, `CompensationPolicyPlanner`, `ConfidencePolicy`, `ConformanceKit`, `ConsoleDebugSink`, `ContentEnvelope`, `ContextWindow`, `CoordinationPolicyGate`, `CredentialDelegationKit`, `DelegationContract`, `DelegationRuntime`, `DeploymentPatternCertificationKit`, `DistributedRecoveryPlanner`, `DistributedRecoveryRunner`, `DistributedRunEnvelope`, `ElevenLabsProducer`, `EnterpriseAutonomyArchitecture`, `EnterpriseAutonomyBenchmarkSuite`, `EnterpriseBoundaryProfile`, `EnterpriseOperatingModel`, `EvalHarness`, `EvalReportArtifact`, `EventBus`, `EvidenceGraph`, `ExecutionGraph`, `ExecutionIdentity`, `ExtensionHost`, `ExtensionManifest`, `ExternalControlPlaneCertificationKit`, `FailureInjectionSuite`, `FalJobBackend`, `FederatedAuditStitcher`, `FederatedDelegationLedger`, `FederatedPromotionBoundaryAdvisor`, `FileAuditSink`, `FileEnvironmentAdapter`, `FileJobStore`, `FileRunLock`, `FileRunStore`, `FleetCanaryEvaluator`, `FleetHealthMonitor`, `FleetImpactComparator`, `FleetRollbackAdvisor`, `FleetRolloutPlan`, `FleetSafetyController`, `FunctionProducer`, `GovernanceHooks`, `GovernanceRecordLedger`, `GovernanceTimeline`, `GovernedImprovementLoop`, `GovernedOutcomeOptimizationLoop`, `HiggsfieldJobBackend`, `HistoricalRoutingAdvisor`, `ImprovementActionPlanner`, `ImprovementEffectTracker`, `ImprovementProposalEngine`, `InMemoryJobStore`, `InMemoryRunLock`, `InMemoryRunStore`, `IncidentBundleExporter`, `IncidentDebugger`, `InteropArtifactRegistry`, `InteropContractValidator`, `InterventionPolicyRegistry`, `InvariantRegistry`, `LearnedAdaptationArtifact`, `LearningBenchmarkSuite`, `LearningLoop`, `MemoryAccessContractRegistry`, `MemoryAccessController`, `MemoryAuditView`, `MemoryConflictResolver`, `MemoryGovernanceBenchmarkSuite`, `MemoryGovernanceDiagnostics`, `MemoryGovernanceReviewWorkflow`, `MemoryProvenanceLedger`, `MemoryRetentionPolicy`, `OperationalScorecard`, `OperatorControlLoop`, `OperatorDashboardSnapshot`, `OperatorInterventionPlanner`, `OperatorSummary`, `OperatorTriageWorkflow`, `OutcomeOptimizationExperiment`, `OutcomeReviewWorkflow`, `OutcomeScorecard`, `PlanningRuntime`, `PolicyAutonomyAttestation`, `PolicyDecisionReport`, `PolicyEvaluationRecord`, `PolicyLifecycleManager`, `PolicyPack`, `PolicyScopeResolver`, `PolicySimulator`, `PolicyTuningAdvisor`, `PreReleaseSimulationSuite`, `ProducerJobRunner`, `ProducerRuntime`, `ProducerTool`, `ProductionPolicyPack`, `ProgressiveAutonomyController`, `PromptArtifact`, `PromptRegistry`, `ProofPromotionGate`, `QueueEnvironmentAdapter`, `RealtimeSession`, `RecoveryPolicyGate`, `ReleaseEvidenceBundle`, `RouteFleetDiagnostics`, `RoutePolicySimulator`, `RoutePromotionProof`, `Run`, `RunBudget`, `RunInspector`, `RunRecipe`, `RunTreeInspector`, `RuntimeEventRedactor`, `SchemaNormalizer`, `SchemaSafety`, `ScopedRunStore`, `SecretResolver`, `ShellEnvironmentAdapter`, `StateBundle`, `StateBundleSerializer`, `StateConsistencyChecker`, `StateContractRegistry`, `StateDiff`, `StateDurableRestoreSuite`, `StateIncidentReconstructor`, `StateIntegrityChecker`, `StateRestorePlanner`, `StorageBackendRegistry`, `ToolMockBuilder`, `ToolPolicy`, `ToolRecorder`, `ToolSandboxRunner`, `ToolSchemaArtifact`, `TraceCorrelation`, `TraceDiffer`, `TraceSerializer`, `TradeoffAnalyzer`, `TransactionalExecutionPlan`, `TrustCertificationExchange`, `UncertaintySupervisionPolicy`, `UnifiedExecutionGraph`, `VerifierEnsemble`, `WebhookEventSink`, `WebhookGovernanceAdapter`, `Workflow`, `WorkflowOutcomeContract`, `WorkflowPreset`, `WorkflowRunner`, `WorkflowStep`, `WorkflowSupervisionCheckpoint`, `normalizeContent`

## More

[Architecture](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/architecture.md) · [Migration from 1.x](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/migration-v2.md) · [All packages](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/README.md#packages)

MIT licensed.
