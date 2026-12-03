import { vi } from 'vitest';

export const requestUrl = (input: RequestInfo | URL) => (input instanceof Request ? input.url : String(input));

export function stubFetch(handler: (url: string, options?: RequestInit) => Promise<Response>) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      if (!(input instanceof Request)) return handler(String(input), init);
      return handler(input.url, {
        method: input.method,
        headers: input.headers,
        signal: input.signal,
        body: input.body ? await input.text() : undefined
      });
    })
  );
}

export const mockSuccessfulFetch = (response: unknown = {}) => {
  const fetchMock = vi
    .fn<(url: string, options?: RequestInit) => Promise<Response>>()
    .mockImplementation(async () => Response.json(response));
  stubFetch(fetchMock);
  return fetchMock;
};

export const readFetchCall = (fetchMock: ReturnType<typeof mockSuccessfulFetch>, index = 0) => {
  const [url, request] = fetchMock.mock.calls[index];
  return { url, method: request?.method, body: request?.body && JSON.parse(request.body as string) };
};
