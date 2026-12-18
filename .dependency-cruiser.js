/** Architecture rules (phase 2: enforced). See docs/handoff/restructure-plan.md. */
module.exports = {
  forbidden: [
    { name: 'no-circular', severity: 'error', from: {}, to: { circular: true } },
    // core is the foundation: it may require itself and npm packages only.
    { name: 'core-requires-no-package', severity: 'error',
      from: { path: '^packages/core/' },
      to: { path: '^(packages/(?!core/)|labs/|agnostic-agents/)' } },
    // labs may depend on anything; only the meta package and tests/examples may depend on labs.
    { name: 'nothing-requires-labs', severity: 'error',
      from: { path: '^packages/' }, to: { path: '^labs/' } },
    // no package may require the meta package
    { name: 'nothing-requires-meta', severity: 'error',
      from: { path: '^(packages|labs)/' }, to: { path: '^agnostic-agents/' } },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '(^|/)(node_modules|coverage|tests|examples|private-agents)(/|$)' },
    tsPreCompilationDeps: false,
  },
};
