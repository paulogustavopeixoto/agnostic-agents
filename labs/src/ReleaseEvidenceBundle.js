const { AssuranceReport } = require('./AssuranceReport');
const { GovernanceRecordLedger } = require('@agnostic-agents/governance');

class ReleaseEvidenceBundle {
  static build({
    candidateId = 'candidate',
    assurance = null,
    benchmarkReport = null,
    fleet = null,
    governance = null,
    rolloutGuard = null,
    routeProofs = [],
    attestations = [],
  } = {}) {
    const assuranceReport = assurance instanceof AssuranceReport
      ? assurance
      : new AssuranceReport(assurance || {});
    const governanceLedger = governance instanceof GovernanceRecordLedger
      ? governance
      : new GovernanceRecordLedger(governance || {});
    const assuranceSummary = assuranceReport.explain();
    const governanceSummary = governanceLedger.summarize();
    const failedBenchmarks = benchmarkReport?.failed || 0;
    const rolloutAction = rolloutGuard?.action || 'allow_rollout';
    const checks = [...assuranceReport.invariants, ...assuranceReport.scenarios];
    const hasAssurance = checks.length > 0 && checks.every(check => check?.passed === true);
    const hasBenchmarks = Number.isSafeInteger(benchmarkReport?.total) && benchmarkReport.total > 0 &&
      Number.isSafeInteger(benchmarkReport.passed) && Number.isSafeInteger(benchmarkReport.failed) &&
      benchmarkReport.passed >= 0 && benchmarkReport.failed >= 0 &&
      benchmarkReport.passed + benchmarkReport.failed === benchmarkReport.total;

    return {
      kind: 'agnostic-agents/release-evidence-bundle',
      version: '1.0.0',
      candidateId,
      assurance: assuranceReport.toJSON(),
      benchmarkReport,
      fleet,
      governance: governanceSummary,
      rolloutGuard,
      routeProofs: [...routeProofs],
      attestations: [...attestations],
      summary: {
        candidateId,
        assuranceVerdict: assuranceSummary.verdict,
        failedBenchmarks,
        governanceRecords: governanceSummary.total || 0,
        routeProofs: routeProofs.length,
        attestations: attestations.length,
        promotionAction:
          !hasAssurance || !hasBenchmarks || !rolloutGuard ||
          assuranceSummary.verdict !== 'allow' || failedBenchmarks > 0 || rolloutAction !== 'allow_rollout'
            ? 'block'
            : 'promote',
      },
    };
  }
}

module.exports = { ReleaseEvidenceBundle };
