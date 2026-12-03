// The server tests (npm test). The files run in parallel, one per worker
// process at a time (each with a database of its own, see
// server/test/support/env.ts), largest first: the long files then start at
// once instead of last, and the short ones fill in around them.
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, 'server', 'test');
// CPU-heavy famous_glazes_tests.ts starts first alongside the largest files so
// its 21-glaze regional solver finishes while shorter files fill the other workers.
const weight = (name) => (name === 'famous_glazes_tests.ts' ? 1e9 : fs.statSync(path.join(dir, name)).size);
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
