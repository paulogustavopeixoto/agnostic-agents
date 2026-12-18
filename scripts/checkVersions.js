#!/usr/bin/env node
// Release guard: every workspace package has the same version, internal dependencies pin that
// exact version, no published package is private, and (optionally) the git tag matches.
//   node scripts/checkVersions.js [v2.0.0-alpha.0]
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const dirs = [...fs.readdirSync(path.join(root, 'packages')).map(n => `packages/${n}`), 'labs', 'agnostic-agents'];
const pkgs = dirs.map(d => ({ dir: d, ...JSON.parse(fs.readFileSync(path.join(root, d, 'package.json'), 'utf8')) }));
const names = new Set(pkgs.map(p => p.name));
const version = pkgs[0].version;
const errors = [];
for (const p of pkgs) {
  if (p.version !== version) errors.push(`${p.name}: version ${p.version} differs from ${version}`);
  if (p.private) errors.push(`${p.name}: is private but would be published`);
  for (const [dep, range] of Object.entries(p.dependencies || {})) {
    if (names.has(dep) && range !== p.version) errors.push(`${p.name}: depends on ${dep}@${range}, expected ${p.version}`);
  }
}
const tag = process.argv[2];
if (tag && tag.replace(/^v/, '') !== version) errors.push(`tag ${tag} does not match package version ${version}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: ${pkgs.length} packages at ${version}`);
console.log(`npm dist-tag: ${version.includes('-') ? 'next' : 'latest'}`);
