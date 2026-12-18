#!/usr/bin/env node
// Offline-install guard: the packages needed to run an agent against a local model must not
// pull in any cloud SDK. Walks the workspace dependency graph from the entry packages.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const ENTRY = ['core', 'agent', 'provider-openai-compatible', 'retrieval'].map(n => `@agnostic-agents/${n}`);
const CLOUD = /^(openai|@anthropic-ai\/|@google\/|@huggingface\/|@pinecone-database\/)/;

const byName = {};
for (const dir of [...fs.readdirSync(path.join(root, 'packages')).map(n => path.join('packages', n)), 'labs', 'agnostic-agents']) {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, dir, 'package.json'), 'utf8'));
  byName[pkg.name] = pkg;
}
const seen = new Set(); const external = new Set();
const visit = name => {
  if (seen.has(name)) return; seen.add(name);
  for (const dep of Object.keys(byName[name].dependencies || {})) {
    if (byName[dep]) visit(dep); else external.add(dep);
  }
};
ENTRY.forEach(visit);
const offenders = [...external].filter(d => CLOUD.test(d));
console.log('Packages:', [...seen].join(', '));
console.log('External dependencies:', [...external].sort().join(', '));
if (offenders.length) { console.error('Cloud SDKs in the offline install set: ' + offenders.join(', ')); process.exit(1); }
console.log('OK: offline install set has no cloud SDK.');
