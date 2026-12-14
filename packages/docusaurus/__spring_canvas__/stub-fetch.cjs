const realFetch = globalThis.fetch;
const json = body => new Response(JSON.stringify(body), {status: 200, headers: {'content-type': 'application/json'}});
globalThis.fetch = (input, init) => {
  const url = typeof input === 'string' ? input : (input && input.url) || String(input);
  if (url.startsWith('https://registry.npmjs.org/yarn')) return Promise.resolve(json({'dist-tags': {latest: '1.22.22'}}));
  if (url.startsWith('https://repo.yarnpkg.com/tags')) return Promise.resolve(json({tags: ['4.2.1', '3.8.7', '3.6.4'], latest: {stable: '4.2.1'}}));
  return realFetch(input, init);
};
