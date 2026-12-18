'use strict';
// Public entry point: merges the exports of every module in this package.
module.exports = Object.assign(
  {},
  require('./src/CoordinationBenchmarkSuite.js'),
  require('./src/CoordinationDiagnostics.js'),
  require('./src/CoordinationLoop.js'),
  require('./src/CoordinationQualityTracker.js'),
  require('./src/CoordinationRoleContract.js'),
  require('./src/CoordinationSafetyGuard.js'),
  require('./src/CoordinationTrace.js'),
  require('./src/CritiqueProtocol.js'),
  require('./src/CritiqueSchemaRegistry.js'),
  require('./src/DecompositionAdvisor.js'),
  require('./src/DelegationBudget.js'),
  require('./src/DisagreementResolver.js'),
  require('./src/MultiPassVerificationEngine.js'),
  require('./src/RoleAwareCoordinationPlanner.js'),
  require('./src/SharedContextScope.js'),
  require('./src/TrustRegistry.js'),
  require('./src/VerificationStrategySelector.js'),
  require('./src/index.js'),
);
