import { lstatSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

function visit(path) {
  const stat = lstatSync(path);
  if (stat.isSymbolicLink()) return;

  if (stat.isDirectory()) {
    for (const name of readdirSync(path).sort()) {
      visit(join(path, name));
    }
    return;
  }

  if (!stat.isFile() || !/\.(?:js|mjs|cjs)$/i.test(path)) return;

  const result = spawnSync(process.execPath, ['--check', path], {
    encoding: 'utf8',
    env: {},
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  if (result.error || result.status !== 0) {
    console.error(`Syntax check failed: ${path}`);
    if (result.error) console.error(result.error.message);
    if (result.stderr) console.error(result.stderr.trimEnd());
    if (result.stdout) console.error(result.stdout.trimEnd());
    if (result.signal) console.error(`Terminated by ${result.signal}`);
    process.exit(1);
  }
}

for (const dir of ['api', 'assets', 'lib', 'scripts', 'tests']) {
  visit(dir);
}

console.log('Server, client and build JavaScript syntax checks passed.');
