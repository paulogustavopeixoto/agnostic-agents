/** Report-only: severity "warn" so nothing fails yet. Phase 2 turns these into errors. */
module.exports = {
  forbidden: [
    { name: 'no-circular', severity: 'warn', from: {}, to: { circular: true } },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '^(node_modules|coverage|tests|examples|private-agents)' },
    tsPreCompilationDeps: false,
  },
};
