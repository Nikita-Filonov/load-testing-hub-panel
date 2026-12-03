import ky from 'ky';

import { SettingsManager } from '@/shared/config';

import { RequestError } from './error';

function createClient(prefixUrl: string) {
  return ky.create({
    prefixUrl,
    fetch: (input, options) => globalThis.fetch(input, options),
    headers: { 'Content-Type': 'application/json' },
    retry: 0,
    timeout: 120_000,
    throwHttpErrors: false,
    hooks: {
      afterResponse: [
        async (_request, _options, response) => {
          if (response.ok) return;
          const payload: unknown = await response.json().catch(() => undefined);
          throw new RequestError(response.status, payload);
        }
      ]
    }
  });
}

let client: ReturnType<typeof createClient> | undefined;
let activePrefix: string;

export function httpClient() {
  const prefix = new URL(SettingsManager.apiUrl || '/', window.location.origin).href;
  if (!client || activePrefix !== prefix) {
    client = createClient(prefix);
    activePrefix = prefix;
  }
  return client;
}
