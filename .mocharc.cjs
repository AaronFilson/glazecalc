// The server tests (npm test). The files run in parallel, one per worker
// process at a time (each with a database of its own, see
// server/test/support/env.ts), largest first: the long files then start at
// once instead of last, and the short ones fill in around them.
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, 'server', 'test');
// CPU-heavy famous_glazes_tests.ts and famous_glazes_versions_tests.ts start first
// on parallel workers so their 21-glaze regional solvers run concurrently while
// shorter files fill the remaining workers.
const HEAVY_SPECS = new Set(['famous_glazes_tests.ts', 'famous_glazes_versions_tests.ts']);
const weight = (name) => (HEAVY_SPECS.has(name) ? 1e9 : fs.statSync(path.join(dir, name)).size);
const spec = fs
  .readdirSync(dir)
  .filter((name) => name.endsWith('_tests.ts'))
  .sort((a, b) => weight(b) - weight(a) || a.localeCompare(b))
  .map((name) => 'server/test/' + name);

module.exports = {
  spec,
  require: ['server/test/support/env.ts', 'server/test/support/app.ts'],
  parallel: true,
  exit: true,
  timeout: 15000
};
