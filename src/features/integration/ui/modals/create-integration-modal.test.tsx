import { fireEvent, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SettingsManager } from '@/shared/config';
import { mockSuccessfulFetch, readFetchCall } from '@/test/fixtures/http';
import { renderWithStore } from '@/test/fixtures/render';

import { CreateIntegrationModal } from './create-integration-modal';

beforeEach(() =>
  SettingsManager.configure({
    serverUrl: 'https://api.example.com',
    apiVersion: '/api/v1',
    apiDateFormat: '',
    apiTimeFormat: '',
    durationFormat: '',
    pickerDateFormat: '',
    pickerTimeFormat: ''
  })
);

afterEach(() => {
  vi.unstubAllGlobals();
  SettingsManager.configure(null);
});

describe('CreateIntegrationModal', () => {
  it('submits edited values with the current service ID and updates the list', async () => {
    const integration = {
      id: 12,
      name: 'Monitoring',
      systemType: 'GRAFANA',
      environmentType: 'PRODUCTION',
      orderIndex: 4,
      urlTemplate: 'https://grafana.example.com/{base_url}'
    };
    const fetchMock = mockSuccessfulFetch({ integration });
    const setModal = vi.fn();
    const { queryClient } = renderWithStore(<CreateIntegrationModal modal setModal={setModal} serviceId={7} />);

    fireEvent.change(screen.getByRole('textbox', { name: 'Name' }), { target: { value: 'Monitoring' } });
    fireEvent.change(screen.getByRole('spinbutton', { name: 'Order index' }), { target: { value: '4' } });
    fireEvent.change(screen.getByRole('textbox', { name: 'URL template' }), {
      target: { value: 'https://grafana.example.com/{base_url}' }
    });
    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'System type' }));
    fireEvent.click(screen.getByRole('option', { name: 'Grafana' }));
    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));

    await waitFor(() => expect(setModal).toHaveBeenCalledWith(false));
    expect(readFetchCall(fetchMock)).toEqual({
      url: 'https://api.example.com/api/v1/integrations',
      method: 'POST',
      body: {
        serviceId: 7,
        name: 'Monitoring',
        systemType: 'GRAFANA',
        environmentType: 'PRODUCTION',
        orderIndex: 4,
        urlTemplate: 'https://grafana.example.com/{base_url}'
      }
    });
    expect(queryClient.getMutationCache().getAll()[0].state.data).toEqual({ integration });
  });

  it('shows URL validation errors without closing the form', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          Response.json({ detail: [{ loc: ['body', 'urlTemplate'], msg: 'Invalid template' }] }, { status: 422 })
        )
    );
    const setModal = vi.fn();
    renderWithStore(<CreateIntegrationModal modal setModal={setModal} serviceId={7} />);

    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));

    expect(await screen.findByText('Invalid template')).toBeInTheDocument();
    expect(setModal).not.toHaveBeenCalled();
  });
});
