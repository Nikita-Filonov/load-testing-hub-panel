import { afterEach, expect, it, vi } from 'vitest';
import { requestJSON, getValidationErrors } from './HTTPClient';
import { getQueryString, getValidationError } from './Utils';

afterEach(() => vi.unstubAllGlobals());

it('serializes repeated query values and passes the cancellation signal to fetch', async () => {
  const fetchMock = vi.fn().mockResolvedValue(Response.json({ items: [1] }));
  vi.stubGlobal('fetch', fetchMock);
  const signal = new AbortController().signal;
  const result = await requestJSON('https://api.example.com', 'GET', {
    url: '/services',
    query: { tags: ['latest', 'experiment'], offset: null },
    signal
  });
  expect(fetchMock).toHaveBeenCalledWith(
    'https://api.example.com/services?tags=latest&tags=experiment',
    expect.objectContaining({ method: 'GET', signal })
  );
  expect(result).toEqual({ items: [1] });
});

it('exposes field errors returned by the API', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(Response.json({ detail: [{ loc: ['body', 'name'], msg: 'Required' }] }, { status: 422 }))
  );
  const errors = await requestJSON('', 'POST', { url: '/services', body: { name: '' } }).catch(getValidationErrors);
  expect(errors).toEqual([{ loc: ['body', 'name'], msg: 'Required' }]);
  expect(getValidationError({ location: 'body.name', validationErrors: getValidationErrors(new Error()) })).toBeNull();
});

it('propagates network failures', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
  await expect(requestJSON('', 'GET', { url: '/services' })).rejects.toThrow('offline');
  expect(getQueryString({ empty: null })).toBe('');
});

it('accepts created resources and successful empty responses', async () => {
  vi.stubGlobal(
    'fetch',
    vi
      .fn()
      .mockResolvedValueOnce(Response.json({ id: 7 }, { status: 201 }))
      .mockResolvedValueOnce(new Response(null, { status: 204 }))
  );
  await expect(requestJSON('', 'POST', { url: '/services', body: {} })).resolves.toEqual({ id: 7 });
  await expect(requestJSON('', 'DELETE', { url: '/services/7' })).resolves.toBeNull();
});
