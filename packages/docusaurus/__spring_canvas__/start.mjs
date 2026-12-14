import {spawn} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const stub = path.join(here, 'stub-fetch.cjs');
const yarn = path.resolve(here, '../../../scripts/run-yarn.js');
const port = process.env.PORT || '3000';
const child = spawn(process.execPath, [yarn, 'run', 'start', '--port', port], {
  cwd: path.resolve(here, '..'),
  stdio: 'inherit',
  env: {...process.env, NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ''} --require ${stub}`.trim()},
});
child.on('exit', code => process.exit(code ?? 1));
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => child.kill(sig));
