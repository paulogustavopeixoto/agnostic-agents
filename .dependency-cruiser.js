/** Report-only: severity "warn" so nothing fails yet. Phase 2 turns these into errors. */
module.exports = {
  forbidden: [
    { name: 'no-circular', severity: 'warn', from: {}, to: { circular: true } },
    // src/core must stay a leaf: it may only require itself (and npm packages).
    { name: 'core-is-leaf', severity: 'warn', from: { path: '^src/core/' }, to: { path: '^src/', pathNot: '^src/core/' } },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '^(node_modules|coverage|tests|examples|private-agents)' },
    tsPreCompilationDeps: false,
  },
};
