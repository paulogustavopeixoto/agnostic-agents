#!/usr/bin/env node
// Folder-level dependency edges and mutual (two-way) pairs in src/, via dependency-cruiser.
const { execFileSync } = require('child_process');
const out = execFileSync('npx', ['depcruise', 'src', '--config', '.dependency-cruiser.js',
  '--collapse', '^src/[^/]+', '--output-type', 'json'], { encoding: 'utf8', maxBuffer: 1 << 26 });
const edges = new Set();
for (const m of JSON.parse(out).modules) {
  for (const d of m.dependencies) {
    if (m.source !== d.resolved && /^src\//.test(m.source) && /^src\//.test(d.resolved)) edges.add(`${m.source}->${d.resolved}`);
  }
}
const list = [...edges].sort();
console.log('Folder edges:'); list.forEach(e => console.log('  ' + e));
const mutual = list.filter(e => { const [a, b] = e.split('->'); return a < b && edges.has(`${b}->${a}`); });
console.log('\nMutual (two-way) folder pairs: ' + mutual.length);
mutual.forEach(e => { const [a, b] = e.split('->'); console.log(`  ${a} <-> ${b}`); });
