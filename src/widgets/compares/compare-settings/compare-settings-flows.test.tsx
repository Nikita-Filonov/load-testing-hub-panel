import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { compareSettingsOptions } from '@/entities/comparison/api/compare-settings-query';
import { mockDemoApi } from '@/test/fixtures/api';
import apiResponses from '@/test/fixtures/api-responses.json';
import { stubFetch } from '@/test/fixtures/http';
import { cachedResponse } from '@/test/fixtures/query';
import { renderRoute, setupRouteTests } from '@/test/fixtures/routes';

setupRouteTests();

it('updates comparison weights and reflects the saved settings', async () => {
  const original = apiResponses['/compare-settings/3'].settings;
  const settings = { ...original, weights: { ...original.weights, averageResponseTime: 0.4 } };
  const fetchMock = mockDemoApi({ 'PATCH /compare-settings/3': { settings } });
  const { queryClient } = renderRoute('/services/3/settings/compare-weights');
  await waitFor(() =>
    expect(cachedResponse(queryClient, '/compare-settings/3')?.settings.weights.averageResponseTime).toBe(0.5)
  );
  await waitFor(() => expect(screen.getByRole('spinbutton', { name: 'Average response time (ms)' })).toHaveValue(0.5));
  const field = screen.getByRole('spinbutton', { name: 'Average response time (ms)' });
  fireEvent.change(field, { target: { value: '0.4' } });
  fireEvent.click(screen.getByTestId('CheckIcon').closest('button')!);
  await waitFor(() =>
    expect(cachedResponse(queryClient, '/compare-settings/3')?.settings.weights.averageResponseTime).toBe(0.4)
  );
  const patch = fetchMock.mock.calls.find(
    ([url, options]) => new URL(url).pathname.endsWith('/compare-settings/3') && options?.method === 'PATCH'
  );
  expect(JSON.parse(patch![1]!.body as string)).toEqual({ weights: settings.weights });
});

it('updates the comparison highlight threshold', async () => {
  const original = apiResponses['/compare-settings/3'].settings;
  const settings = { ...original, highlightThreshold: { ...original.highlightThreshold, compareWithAverage: -35 } };
  const fetchMock = mockDemoApi({ 'PATCH /compare-settings/3': { settings } });
  const { queryClient } = renderRoute('/services/3/settings/compare-highlight-threshold');
  await waitFor(() => expect(screen.getByRole('spinbutton', { name: 'Compare with average' })).toHaveValue(-50), {
    timeout: 12000
  });
  const field = screen.getByRole('spinbutton', { name: 'Compare with average' });
  fireEvent.change(field, { target: { value: '-35' } });
  fireEvent.click(screen.getByTestId('CheckIcon').closest('button')!);
  await waitFor(() =>
    expect(cachedResponse(queryClient, '/compare-settings/3')?.settings.highlightThreshold.compareWithAverage).toBe(-35)
  );
  const patch = fetchMock.mock.calls.find(
    ([url, options]) => new URL(url).pathname.endsWith('/compare-settings/3') && options?.method === 'PATCH'
  );
  expect(JSON.parse(patch![1]!.body as string)).toEqual({ highlightThreshold: settings.highlightThreshold });
});

it.each([
  ['compare-weights', 'Average response time (ms)', 0.5],
  ['compare-highlight-threshold', 'Compare with average', -50]
] as const)(
  'protects %s until settings load and keeps the draft through a failed refresh',
  async (route, label, initial) => {
    const endpoint = 'GET /compare-settings/3';
    const errors: Record<string, { status: number; body: unknown }> = { [endpoint]: { status: 503, body: {} } };
    const fetchMock = mockDemoApi({}, errors);
    const { queryClient } = renderRoute(`/services/3/settings/${route}`);
    await screen.findByText('Could not load comparison settings.');
    const save = screen.getByRole('button', { name: 'Save settings' });
    expect(save).toBeDisabled();
    expect(screen.queryByRole('spinbutton')).toBeNull();
    fireEvent.click(save);
    expect(fetchMock.mock.calls.filter(([, opts]) => opts?.method === 'PATCH')).toHaveLength(0);

    delete errors[endpoint];
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    const field = await screen.findByRole('spinbutton', { name: label });
    expect(field).toHaveValue(initial);
    fireEvent.change(field, { target: { value: '0.2' } });
    errors[endpoint] = { status: 503, body: {} };
    await act(() => queryClient.invalidateQueries({ queryKey: compareSettingsOptions(3).queryKey }));
    await screen.findByText(/Could not refresh comparison settings/);
    expect(save).toBeDisabled();
    expect(field).toHaveValue(0.2);
    delete errors[endpoint];
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    await waitFor(() => expect(save).toBeEnabled());
    expect(field).toHaveValue(0.2);
  }
);

it('blocks saves during the initial read and an in-flight write and retains newer edits', async () => {
  const demoFetch = mockDemoApi();
  let finishRead!: () => void;
  let finishWrite!: () => void;
  const read = new Promise<void>((resolve) => {
    finishRead = resolve;
  });
  const write = new Promise<void>((resolve) => {
    finishWrite = resolve;
  });
  const fetchMock = vi.fn(async (url: string, options?: RequestInit) => {
    if (url.endsWith('/compare-settings/3')) await (options?.method === 'PATCH' ? write : read);
    return demoFetch(url, options);
  });
  stubFetch(fetchMock);
  renderRoute('/services/3/settings/compare-weights');
  const save = await screen.findByRole('button', { name: 'Save settings' });
  expect(save).toBeDisabled();
  expect(screen.queryByRole('spinbutton')).toBeNull();
  finishRead();
  const field = await screen.findByRole('spinbutton', { name: 'Average response time (ms)' });
  fireEvent.change(field, { target: { value: '0.4' } });
  fireEvent.click(save);
  fireEvent.click(save);
  await waitFor(() => expect(save).toBeDisabled());
  fireEvent.click(save);
  fireEvent.change(field, { target: { value: '0.3' } });
  finishWrite();
  await waitFor(() => expect(save).toBeEnabled());
  expect(field).toHaveValue(0.3);
  expect(fetchMock.mock.calls.filter(([, opts]) => opts?.method === 'PATCH')).toHaveLength(1);
});

it('keeps the edited settings available after a rejected save', async () => {
  mockDemoApi({}, { 'PATCH /compare-settings/3': { status: 422, body: { detail: [{ msg: 'Invalid weight' }] } } });
  renderRoute('/services/3/settings/compare-weights');
  const field = await screen.findByRole('spinbutton', { name: 'Average response time (ms)' });
  fireEvent.change(field, { target: { value: '0.9' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save settings' }));
  expect(await screen.findByText('Invalid weight')).toBeVisible();
  expect(field).toHaveValue(0.9);
});
