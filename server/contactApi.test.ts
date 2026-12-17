import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer, request } from 'node:http';
import { test, type TestContext } from 'node:test';
import { handleContactRequest } from './contactRequestHandler';
import { handleContactSubmission } from '../src/lib/contactFormServer';

const env = { web3formsAccessKey: 'fake-test-key' };
const captchaEnv = { ...env, yandexCaptchaServerKey: 'fake-server-key', yandexCaptchaClientKey: 'fake-client-key' };
const payload = { name: 'Test User', email: 'tester@example.org', message: 'A valid test message.', captchaToken: 'fake-test-token' };

test('malformed payloads never call either upstream', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => { throw new Error('unexpected fetch'); });
  const invalid = [null, 12, 'text', false, [], {}, { ...payload, company: {} }, { ...payload, formStartedAt: [] }, { ...payload, captchaToken: 1 }];
  for (const body of invalid) {
    const result = await handleContactSubmission(body, captchaEnv);
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.status, 400);
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test('the HTTP handler returns JSON 400 for null and a wrong field type', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => { throw new Error('unexpected fetch'); });
  const server = createServer((req, res) => void handleContactRequest(req, res, {}));
  t.after(() => new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  assert.ok(address && typeof address !== 'string');

  async function send(body: unknown) {
    assert.ok(address && typeof address !== 'string');
    return new Promise<number | undefined>((resolve, reject) => {
      const req = request({ host: '127.0.0.1', port: address.port, path: '/api/contact', method: 'POST', headers: { 'Content-Type': 'application/json' } }, (res) => {
        assert.match(String(res.headers['content-type']), /application\/json/);
        res.resume();
        res.on('end', () => resolve(res.statusCode));
      });
      req.on('error', reject);
      req.end(JSON.stringify(body));
    });
  }

  assert.equal(await send(null), 400);
  assert.equal(await send({ ...payload, company: 42 }), 400);
  assert.equal(fetch.mock.callCount(), 0);
});

test('valid payload checks CAPTCHA then sends through Web3Forms, both with a bounded signal', async (t) => {
  const createTimeout = t.mock.method(AbortSignal, 'timeout', () => new AbortController().signal);
  const calls: { url: string; init?: RequestInit }[] = [];
  t.mock.method(globalThis, 'fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, init });
    return url.includes('yandex.ru') ? Response.json({ status: 'ok' }) : Response.json({ success: true });
  });

  assert.deepEqual(await handleContactSubmission(payload, captchaEnv), { ok: true });
  assert.equal(calls.length, 2);
  assert.match(calls[0].url, /smartcaptcha\.cloud\.yandex\.ru\/validate/);
  assert.match(calls[1].url, /web3forms\.com/);
  assert.equal(new URLSearchParams(String(calls[0].init?.body)).get('token'), payload.captchaToken);
  assert.equal(JSON.parse(String(calls[1].init?.body)).email, payload.email);
  assert.ok(calls.every(({ init }) => init?.signal instanceof AbortSignal));
  assert.deepEqual(createTimeout.mock.calls.map(({ arguments: args }) => args), [[5_000], [5_000]]);
});

function simulatedTimeout(t: TestContext) {
  const timeout = t.mock.method(AbortSignal, 'timeout', () => {
    const controller = new AbortController();
    queueMicrotask(() => controller.abort(new DOMException('Timed out', 'TimeoutError')));
    return controller.signal;
  });
  const fetch = t.mock.method(globalThis, 'fetch', (_input: RequestInfo | URL, init?: RequestInit) => (
    new Promise<Response>((_resolve, reject) => {
      assert.ok(init?.signal);
      init.signal.addEventListener('abort', () => reject(init.signal?.reason), { once: true });
    })
  ));
  return { timeout, fetch };
}

test('CAPTCHA timeout fails closed before Web3Forms', async (t) => {
  const { timeout, fetch } = simulatedTimeout(t);
  const result = await handleContactSubmission(payload, captchaEnv);
  assert.deepEqual(result, { ok: false, status: 400, message: 'Не удалось проверить капчу. Попробуйте позже.' });
  assert.equal(fetch.mock.callCount(), 1);
  assert.deepEqual(timeout.mock.calls[0].arguments, [5_000]);
});

test('Web3Forms timeout returns the existing network error', async (t) => {
  const { timeout, fetch } = simulatedTimeout(t);
  const result = await handleContactSubmission(payload, env);
  assert.deepEqual(result, { ok: false, status: 502, message: 'Ошибка сети. Проверьте интернет или напишите на почту напрямую.' });
  assert.equal(fetch.mock.callCount(), 1);
  assert.deepEqual(timeout.mock.calls[0].arguments, [5_000]);
});
