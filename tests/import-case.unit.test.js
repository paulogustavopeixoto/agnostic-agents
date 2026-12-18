const fs = require('fs');
const path = require('path');

test('relative source imports match exact filesystem casing', () => {
  const root = path.resolve(__dirname, '..');
  const files = [path.join(root, 'agnostic-agents', 'index.js')];
  const walk = directory => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const full = path.join(directory, entry.name);
      if (entry.name === 'node_modules') continue;
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.js')) files.push(full);
    }
  };
  for (const dir of fs.readdirSync(path.join(root, 'packages')).map(n => path.join(root, 'packages', n)).concat(path.join(root, 'labs'))) walk(dir);
  const mismatches = [];
  for (const file of files) {
    for (const match of fs.readFileSync(file, 'utf8').matchAll(/require\(['"](\.[^'"]+)['"]\)/g)) {
      const resolved = require.resolve(path.resolve(path.dirname(file), match[1]));
      let directory = root;
      for (const segment of path.relative(root, resolved).split(path.sep)) {
        if (!fs.readdirSync(directory).includes(segment)) {
          mismatches.push(`${path.relative(root, file)}: ${match[1]}`);
          break;
        }
        directory = path.join(directory, segment);
      }
    }
  }
  expect(mismatches).toEqual([]);
});
