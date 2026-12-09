const realFetch = globalThis.fetch;
globalThis.fetch = async function (input, init) {
  const url = typeof input === 'string' ? input : (input && input.url) || String(input);
  const json = (b) => new Response(JSON.stringify(b), {status: 200, headers: {'content-type': 'application/json'}});
  if (url.startsWith('https://registry.npmjs.org/yarn')) return json({name: 'yarn', 'dist-tags': {latest: '1.22.22'}});
  if (url.startsWith('https://repo.yarnpkg.com/tags')) return json({latest: {version: '4.9.0'}, tags: ['4.9.0', '4.8.0', '3.8.7', '3.6.4', '2.4.3']});
  return realFetch.apply(this, arguments);
};
