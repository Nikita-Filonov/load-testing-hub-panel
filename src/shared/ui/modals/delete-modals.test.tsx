import { fireEvent, screen, waitFor } from '@testing-library/react';
import { ReactElement } from 'react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import { DeleteIntegrationModal } from '@/features/integration/ui/modals/delete-integration-modal';
import { DeleteLoadTestResultModal } from '@/features/result/ui/modals/load-tests-results/delete-load-test-result-modal';
import { DeleteScenarioModal } from '@/features/scenario/ui/modals/delete-scenario-modal';
import { DeleteServiceModal } from '@/features/service/ui/modals/delete-service-modal';
import { SettingsManager } from '@/shared/config';
import { mockDemoApi } from '@/test/fixtures/api';
import { renderWithStore } from '@/test/fixtures/render';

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

type Case = [string, string, (setModal: (open: boolean) => void) => ReactElement];
const cases: Case[] = [
  ['service', '/services/3', (setModal) => <DeleteServiceModal modal setModal={setModal} serviceId={3} />],
  ['scenario', '/scenarios/5', (setModal) => <DeleteScenarioModal modal setModal={setModal} scenarioId={5} />],
  [
    'integration',
    '/integrations/3',
    (setModal) => <DeleteIntegrationModal modal setModal={setModal} integrationId={3} />
  ],
  [
    'load test result',
    '/load-test-results/64',
    (setModal) => <DeleteLoadTestResultModal modal setModal={setModal} loadTestResultId={64} />
  ]
];

it.each(cases)('keeps the %s confirmation open when deletion fails', async (_name, endpoint, element) => {
  const fetchMock = mockDemoApi(
    {},
    {
      [`DELETE ${endpoint}`]: {
        status: 500,
        body: { detail: 'Database is unavailable' }
      }
    }
  );
  const setModal = vi.fn();
  renderWithStore(element(setModal));
  const confirm = screen.getByRole('button', { name: 'Confirm' });
  fireEvent.click(confirm);
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
  await waitFor(() => expect(confirm).not.toBeDisabled());
  expect(setModal).not.toHaveBeenCalled();
  expect(screen.getByRole('dialog')).toBeInTheDocument();
});
