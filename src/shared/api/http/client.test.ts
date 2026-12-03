import { afterEach, expect, it, vi } from 'vitest';

import { getQueryString, getValidationError, getValidationErrors, httpClient } from './index';

afterEach(() => vi.unstubAllGlobals());

it('serializes repeated values and omits null filters', () => {
  expect(getQueryString({ tags: ['latest', 'experiment'], offset: null })).toBe('?tags=latest&tags=experiment');
  expect(getQueryString({ empty: null })).toBe('');
});

it('exposes field errors returned by the API', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(Response.json({ detail: [{ loc: ['body', 'name'], msg: 'Required' }] }, { status: 422 }))
  );
  const errors = await httpClient()
    .post('services', { json: { name: '' } })
    .then(() => {
      throw new Error('Expected HTTP 422');
    }, getValidationErrors);
  expect(errors).toEqual([{ loc: ['body', 'name'], msg: 'Required' }]);
  expect(getValidationError({ location: 'body.name', validationErrors: errors })).toMatchObject({ msg: 'Required' });
  expect(getValidationError({ location: 'body.name', validationErrors: getValidationErrors(new Error()) })).toBeNull();
});

it('propagates network failures', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
  await expect(httpClient().get('services')).rejects.toThrow('offline');
});

it('accepts created resources and successful empty responses', async () => {
  vi.stubGlobal(
    'fetch',
    vi
      .fn()
      .mockResolvedValueOnce(Response.json({ id: 7 }, { status: 201 }))
      .mockResolvedValueOnce(new Response(null, { status: 204 }))
  );
  await expect(httpClient().post('services', { json: {} }).json()).resolves.toEqual({ id: 7 });
  expect((await httpClient().delete('services/7')).status).toBe(204);
});
