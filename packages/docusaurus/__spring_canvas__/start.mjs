import {spawn} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const stub = path.join(here, 'fetch-stub.cjs');
const yarn = path.resolve(here, '../../../scripts/run-yarn.js');
const port = process.env.PORT || '3000';
const child = spawn(process.execPath, [yarn, 'run', 'docusaurus', 'start', '--port', port, '--host', '127.0.0.1', '--no-open'], {
  cwd: path.resolve(here, '..'),
  stdio: 'inherit',
  env: {...process.env, NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ''} --require ${stub}`.trim()},
});
child.on('exit', code => process.exit(code ?? 1));
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => child.kill(s));
