const http = require('http');
const { CompatibleChatAdapter } = require('..');

let server; let origin; let seen;
beforeAll(done => {
  server = http.createServer((req, res) => {
    let body = '';
    req.on('data', c => { body += c; });
    req.on('end', () => {
      seen = { url: req.url, auth: req.headers.authorization, body: JSON.parse(body) };
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ choices: [{ message: { content: 'hi from local' }, finish_reason: 'stop' }],
        usage: { prompt_tokens: 1, completion_tokens: 2, total_tokens: 3 } }));
    });
  });
  server.listen(0, '127.0.0.1', () => { origin = `http://127.0.0.1:${server.address().port}`; done(); });
});
afterAll(done => { server.close(() => done()); });

test('works against a local http server with no API key and sends no Authorization header', async () => {
  const adapter = new CompatibleChatAdapter({ origin, model: 'llama3', allowInsecureHttp: true });
  const result = await adapter.generateText('hello');
  expect(result.message).toBe('hi from local');
  expect(seen.url).toBe('/v1/chat/completions');
  expect(seen.auth).toBeUndefined();
  expect(seen.body.model).toBe('llama3');
});

test('sends a bearer token when an API key is provided', async () => {
  const adapter = new CompatibleChatAdapter({ origin, model: 'm', apiKey: 'secret', allowInsecureHttp: true });
  await adapter.generateText('hello');
  expect(seen.auth).toBe('Bearer secret');
});

test('refuses plain http unless explicitly allowed', () => {
  expect(() => new CompatibleChatAdapter({ origin, model: 'm' })).toThrow(TypeError);
});

test('still requires a model and rejects an empty API key', () => {
  expect(() => new CompatibleChatAdapter({ origin: 'https://example.com' })).toThrow(TypeError);
  expect(() => new CompatibleChatAdapter({ origin: 'https://example.com', model: 'm', apiKey: ' ' })).toThrow(TypeError);
});
