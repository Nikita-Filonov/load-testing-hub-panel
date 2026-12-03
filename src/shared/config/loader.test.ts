import { afterEach, expect, it, vi } from 'vitest';

import { SettingsManager } from './settings';

afterEach(() => {
  localStorage.clear();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it('loads runtime settings before startup, then uses the cached config offline', async () => {
  const fetch = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ serverUrl: 'https://runtime.test', apiVersion: '/v2' }))
    .mockRejectedValue(new Error('offline'));
  vi.stubGlobal('fetch', fetch);
  vi.stubEnv('VITE_SERVER_URL', 'https://build.test');
  await SettingsManager.setup();
  expect(SettingsManager.apiUrl).toBe('https://runtime.test/v2');
  await SettingsManager.setup();
  expect(SettingsManager.apiUrl).toBe('https://runtime.test/v2');
});

it('uses build settings when the endpoint and cached configuration are unavailable', async () => {
  vi.stubEnv('VITE_SERVER_URL', 'https://build.test');
  vi.stubEnv('VITE_API_VERSION', '/api/v1');
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 503 })));
  await SettingsManager.setup();
  expect(SettingsManager.apiUrl).toBe('https://build.test/api/v1');
});

it('preserves the last valid runtime endpoint when a new response has an invalid shape', async () => {
  vi.stubGlobal(
    'fetch',
    vi
      .fn()
      .mockResolvedValueOnce(Response.json({ serverUrl: 'https://working.test', apiVersion: '/api' }))
      .mockResolvedValueOnce(Response.json({ serverUrl: 42 }))
  );
  await SettingsManager.setup();
  await SettingsManager.setup();
  expect(SettingsManager.apiUrl).toBe('https://working.test/api');
});

it('uses the runtime settings when browser storage is disabled', async () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('Storage disabled');
  });
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ serverUrl: '', apiVersion: '/same-origin' })));
  await SettingsManager.setup();
  expect(SettingsManager.apiUrl).toBe('/same-origin');
});
