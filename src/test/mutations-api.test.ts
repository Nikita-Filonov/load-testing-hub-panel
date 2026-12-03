import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getCompareResultWithResults } from '@/entities/comparison/api/compare-result-with-results-api';
import { updateCompareSettings } from '@/entities/comparison/api/compare-settings-api';
import { getDefaultCompareSettingsWeights } from '@/entities/comparison/lib/utils';
import {
  createIntegration,
  deleteIntegration,
  getIntegrations,
  updateIntegration
} from '@/entities/integration/api/integrations-api';
import { getDefaultCreateIntegrationRequest } from '@/entities/integration/lib/utils';
import { getLoadTestResults, updateLoadTestResult } from '@/entities/result/api/load-test-results-api';
import { createScenario, getScenarios } from '@/entities/scenario/api/scenarios-api';
import { getDefaultCreateScenarioRequest } from '@/entities/scenario/lib/utils';
import { createService, deleteService, updateService } from '@/entities/service/api/services-api';
import { getDefaultCreateServiceRequest } from '@/entities/service/lib/utils';
import { SettingsManager } from '@/shared/config';
import { mockSuccessfulFetch, readFetchCall } from '@/test/fixtures/http';

import { mockDemoApi } from './fixtures/api';
import responses from './fixtures/api-responses.json';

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

describe('service and scenario API flows', () => {
  it('sends service create, update and delete to the expected resource', async () => {
    const fetchMock = mockSuccessfulFetch({
      details: { ...responses['/services/details/3'].details, id: 7, name: 'Checkout' }
    });

    const create = { ...getDefaultCreateServiceRequest(), name: 'Checkout' };

    const created = await createService(create);
    await updateService(7, { ...create, name: 'Orders' });
    await deleteService(7);

    expect(created).toMatchObject({ details: { id: 7, name: 'Checkout' } });
    expect(readFetchCall(fetchMock, 0)).toEqual({
      url: 'https://api.example.com/api/v1/services',
      method: 'POST',
      body: create
    });
    expect(readFetchCall(fetchMock, 1)).toEqual({
      url: 'https://api.example.com/api/v1/services/7',
      method: 'PATCH',
      body: { ...create, name: 'Orders' }
    });
    expect(readFetchCall(fetchMock, 2)).toMatchObject({
      url: 'https://api.example.com/api/v1/services/7',
      method: 'DELETE'
    });
  });

  it('filters scenarios by service and sends a new scenario to the same API', async () => {
    const fetchMock = mockDemoApi({
      'GET /scenarios': { scenarios: [] },
      'POST /scenarios': responses['/scenarios/details/5']
    });

    const create = { ...getDefaultCreateScenarioRequest(), serviceId: 7, name: 'Peak traffic' };

    expect(await getScenarios({ serviceId: 7 })).toEqual({ scenarios: [] });
    await createScenario(create);

    expect(readFetchCall(fetchMock, 0).url).toBe('https://api.example.com/api/v1/scenarios?serviceId=7');
    expect(readFetchCall(fetchMock, 1)).toEqual({
      url: 'https://api.example.com/api/v1/scenarios',
      method: 'POST',
      body: create
    });
  });
});

describe('integration and result API flows', () => {
  it('sends integration CRUD requests and URL preview', async () => {
    const fetchMock = mockDemoApi({
      'POST /integrations': responses['/integrations/3'],
      'PATCH /integrations/12': responses['/integrations/3'],
      'DELETE /integrations/12': {}
    });

    const create = { ...getDefaultCreateIntegrationRequest(), serviceId: 7, name: 'Grafana' };
    await getIntegrations({ serviceId: 7 });
    await createIntegration(create);
    await updateIntegration(12, { ...create, name: 'Monitoring' });
    await deleteIntegration(12);

    expect(readFetchCall(fetchMock, 0).url).toBe('https://api.example.com/api/v1/integrations?serviceId=7');
    expect(readFetchCall(fetchMock, 1)).toMatchObject({ method: 'POST', body: create });
    expect(readFetchCall(fetchMock, 2)).toMatchObject({
      url: 'https://api.example.com/api/v1/integrations/12',
      method: 'PATCH',
      body: expect.objectContaining({ name: 'Monitoring' })
    });
    expect(readFetchCall(fetchMock, 3)).toMatchObject({
      url: 'https://api.example.com/api/v1/integrations/12',
      method: 'DELETE'
    });
  });

  it('preserves result paging and filters, and updates comments with scenario context', async () => {
    const fetchMock = mockDemoApi({ 'PATCH /load-test-results/31': responses['/load-test-results/details/64'] });

    const query = {
      serviceId: 7,
      scenarioId: 3,
      startedAt: null,
      finishedAt: null,
      triggerCIProjectVersion: null,
      offset: 20,
      limit: 20
    };
    await getLoadTestResults(query);
    await updateLoadTestResult(31, { scenarioId: 3 }, { comment: 'Retest' });

    const listUrl = new URL(readFetchCall(fetchMock, 0).url);
    expect(listUrl.pathname).toBe('/api/v1/load-test-results');
    expect(Object.fromEntries(listUrl.searchParams)).toMatchObject({
      serviceId: '7',
      scenarioId: '3',
      offset: '20',
      limit: '20'
    });
    expect(listUrl.searchParams.has('startedAt')).toBe(false);
    expect(readFetchCall(fetchMock, 1)).toEqual({
      url: 'https://api.example.com/api/v1/load-test-results/31?scenarioId=3',
      method: 'PATCH',
      body: { comment: 'Retest' }
    });
  });
});

describe('comparison API flows', () => {
  it('passes comparison identifiers and updates service comparison weights', async () => {
    const fetchMock = mockDemoApi({ 'PATCH /compare-settings/7': responses['/compare-settings/3'] });
    const query = { loadTestResultId: 31, compareWithLoadTestResults: [30, 29] };
    await getCompareResultWithResults(query);
    await updateCompareSettings(7, {
      weights: getDefaultCompareSettingsWeights()
    });

    const compareUrl = new URL(readFetchCall(fetchMock, 0).url);
    expect(compareUrl.pathname).toBe('/api/v1/compares/compare-result-with-results');
    expect(compareUrl.searchParams.get('loadTestResultId')).toBe('31');
    expect(compareUrl.searchParams.getAll('compareWithLoadTestResults')).toEqual(['30', '29']);
    expect(readFetchCall(fetchMock, 1)).toMatchObject({
      url: 'https://api.example.com/api/v1/compare-settings/7',
      method: 'PATCH',
      body: { weights: expect.objectContaining({ numberOfRequests: 0 }) }
    });
  });
});
