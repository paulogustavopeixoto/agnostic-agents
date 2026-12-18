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

// Strongly connected components of size > 1 = any folder cycle (including longer than two-way).
const top = x => x.split('/').slice(0, 2).join('/');
const g = {};
list.forEach(e => { const [a, b] = e.split('->').map(top); if (a !== b) { (g[a] = g[a] || new Set()).add(b); g[b] = g[b] || new Set(); } });
let idx = 0; const st = [], on = new Set(), ix = {}, low = {}, sccs = [];
const dfs = v => { ix[v] = low[v] = idx++; st.push(v); on.add(v);
  for (const w of g[v]) { if (ix[w] === undefined) { dfs(w); low[v] = Math.min(low[v], low[w]); } else if (on.has(w)) low[v] = Math.min(low[v], ix[w]); }
  if (low[v] === ix[v]) { const c = []; let w; do { w = st.pop(); on.delete(w); c.push(w); } while (w !== v); if (c.length > 1) sccs.push(c.sort()); } };
Object.keys(g).forEach(v => ix[v] === undefined && dfs(v));
console.log('\nFolder cycles (strongly connected groups): ' + sccs.length);
sccs.forEach(c => console.log('  ' + c.join(', ')));
process.exitCode = 0;
