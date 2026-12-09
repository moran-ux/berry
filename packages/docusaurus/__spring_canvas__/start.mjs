import {spawn} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const runYarn = path.resolve(here, '../../../scripts/run-yarn.js');
const preload = path.join(here, 'preload.cjs');
const port = process.env.PORT || '3000';
const child = spawn(process.execPath, [runYarn, 'start', '--port', port], {
  cwd: path.resolve(here, '..'),
  stdio: 'inherit',
  env: {...process.env, NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ''} --require ${preload}`.trim()},
});
child.on('exit', code => process.exit(code ?? 1));
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => child.kill(s));
