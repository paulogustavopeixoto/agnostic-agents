const { EvalHarness } = require('@agnostic-agents/core');

class FailureInjectionSuite {
  constructor({ evalHarness = null } = {}) {
    this.evalHarness = evalHarness instanceof EvalHarness ? evalHarness : new EvalHarness();
  }

  buildScenarios({
    worker = {},
    fleet = {},
    controlPlane = {},
  } = {}) {
    return [
      {
        id: 'worker-recovery-chaos',
        run: async () => ({
          recovered: worker.recovered === true,
          checkpointed: worker.checkpointed === true,
        }),
        assert: async output => output.recovered === true && output.checkpointed === true,
      },
      {
        id: 'fleet-canary-chaos',
        run: async () => ({
          halted: fleet.halted === true,
          rollbackReady: fleet.rollbackReady === true,
        }),
        assert: async output => output.halted === true && output.rollbackReady === true,
      },
      {
        id: 'control-plane-failover-chaos',
        run: async () => ({
          auditPreserved: controlPlane.auditPreserved === true,
          operatorFallback: controlPlane.operatorFallback === true,
        }),
        assert: async output => output.auditPreserved === true && output.operatorFallback === true,
      },
    ];
  }

  async run(options = {}) {
    this.evalHarness.scenarios = this.buildScenarios(options);
    return this.evalHarness.run();
  }
}

module.exports = { FailureInjectionSuite };
