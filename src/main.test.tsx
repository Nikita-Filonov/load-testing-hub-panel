import { act, screen } from '@testing-library/react';
import { createRoot } from 'react-dom/client';
import { afterEach, expect, it, vi } from 'vitest';

import { SettingsManager } from '@/shared/config';
import { stubFetch } from '@/test/fixtures/http';

vi.mock('react-dom/client', async (importOriginal) => {
  const client = await importOriginal<typeof import('react-dom/client')>();
  return { ...client, createRoot: vi.fn(client.createRoot) };
});

afterEach(async () => {
  const root = vi.mocked(createRoot).mock.results.find(({ type }) => type === 'return')?.value;
  if (root) await act(async () => root.unmount());
  vi.unstubAllGlobals();
  SettingsManager.configure(null);
});

it('boots the application at the services route with runtime configuration', async () => {
  document.body.innerHTML = '<div id="root"></div>';
  window.history.replaceState({}, '', '/services');
  const fetchMock = vi.fn().mockImplementation(async (url: string) =>
    Response.json(
      url === '/config'
        ? { serverUrl: 'https://api.example.com', apiVersion: '/api/v1' }
        : {
            services: [
              {
                id: 7,
                name: 'Checkout',
                url: 'https://checkout.example.com',
                numberOfScenarios: 2,
                numberOfLoadTestResults: 3
              }
            ]
          }
    )
  );
  stubFetch(fetchMock);

  await act(async () => {
    await import('./main');
  });

  expect(await screen.findByText('#7 Checkout')).toBeInTheDocument();
  expect(fetchMock.mock.calls.map(([url]) => url)).toContain('https://api.example.com/api/v1/services');
}, 15000);
