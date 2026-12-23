let orig = globalThis.fetch;
const json = (b) => new Response(JSON.stringify(b), {status: 200, headers: {'content-type': 'application/json'}});
const wrapped = async (input, init) => {
  const url = typeof input === 'string' ? input : input.url || String(input);
  if (url.startsWith('https://registry.npmjs.org/yarn')) return json({'dist-tags': {latest: '1.22.22'}});
  if (url.startsWith('https://repo.yarnpkg.com/tags')) return json({tags: ['3.8.7', '3.6.4', '4.0.0', '4.9.1']});
  require('fs').appendFileSync(__dirname + '/stub.log', 'FETCH ' + url + String.fromCharCode(10)); return orig(input, init);
};
Object.defineProperty(globalThis, 'fetch', {configurable: true, enumerable: true, get: () => wrapped, set: (v) => { orig = v; }});
require('fs').appendFileSync(__dirname + '/stub.log', 'loaded pid=' + process.pid + ' argv=' + process.argv.slice(1).join(' ') + ' NODE_OPTIONS=' + process.env.NODE_OPTIONS + '\n');
