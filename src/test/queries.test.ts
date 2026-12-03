import { QueryClient, type FetchQueryOptions } from '@tanstack/react-query';
import { afterEach, expect, it, vi } from 'vitest';

import { averageAnalyticsOptions } from '@/entities/analytics/api/average-analytics-query';
import {
  methodsNumberOfRequestsAnalyticsOptions,
  methodsRequestsPerSecondAnalyticsOptions,
  methodsResponseTimesAnalyticsOptions
} from '@/entities/analytics/api/methods-analytics-query';
import {
  resultsNumberOfRequestsAnalyticsOptions,
  resultsPercentilesAnalyticsOptions,
  resultsRequestsPerSecondAnalyticsOptions,
  resultsResponseTimesAnalyticsOptions
} from '@/entities/analytics/api/results-analytics-query';
import { compareAveragesWithScenarioOptions } from '@/entities/comparison/api/compare-averages-with-scenario-query';
import {
  compareLoadTestResultsHistoryNumberOfRequestsOptions,
  compareLoadTestResultsHistoryNumberOfUsersOptions,
  compareLoadTestResultsHistoryRequestsPerSecondOptions,
  compareLoadTestResultsHistoryResponseTimesOptions
} from '@/entities/comparison/api/compare-load-test-results-history-query';
import {
  compareMethodResultsHistoryNumberOfRequestsOptions,
  compareMethodResultsHistoryNumberOfUsersOptions,
  compareMethodResultsHistoryRequestsPerSecondOptions,
  compareMethodResultsHistoryResponseTimesOptions
} from '@/entities/comparison/api/compare-method-results-history-query';
import { compareMethodWithScenarioOptions } from '@/entities/comparison/api/compare-method-with-scenario-query';
import { compareResultWithAveragesOptions } from '@/entities/comparison/api/compare-result-with-averages-query';
import { compareResultWithResultsOptions } from '@/entities/comparison/api/compare-result-with-results-query';
import { compareResultWithScenarioOptions } from '@/entities/comparison/api/compare-result-with-scenario-query';
import { compareSettingsOptions } from '@/entities/comparison/api/compare-settings-query';
import {
  integrationOptions,
  integrationsOptions,
  shortIntegrationsOptions
} from '@/entities/integration/api/integrations-query';
import {
  methodDetailsNumberOfRequestsAnalyticsOptions,
  methodDetailsOptions,
  methodDetailsPercentilesAnalyticsOptions,
  methodDetailsRequestsPerSecondAnalyticsOptions,
  methodDetailsResponseTimesAnalyticsOptions,
  methodsOptions,
  shortMethodsOptions
} from '@/entities/method/api/methods-query';
import { exceptionResultDetailsOptions, exceptionResultsOptions } from '@/entities/result/api/exception-results-query';
import { loadTestResultsHistoryOptions } from '@/entities/result/api/load-test-results-history-query';
import { loadTestResultDetailsOptions, loadTestResultsOptions } from '@/entities/result/api/load-test-results-query';
import { methodResultsHistoryOptions } from '@/entities/result/api/method-results-history-query';
import { methodResultDetailsOptions, methodResultsOptions } from '@/entities/result/api/method-results-query';
import { ratioResultsOptions } from '@/entities/result/api/ratio-results-query';
import { ProtocolType } from '@/entities/result/types/method-results';
import { scenarioSettingsOptions } from '@/entities/scenario/api/scenario-settings-query';
import { scenarioDetailsOptions, scenarioOptions, scenariosOptions } from '@/entities/scenario/api/scenarios-query';
import { serviceDetailsOptions, serviceOptions, servicesOptions } from '@/entities/service/api/services-query';
import { SettingsManager } from '@/shared/config';

import responses from './fixtures/api-responses.json';

const analyticsPeriod = { endDatetime: '2026-09-28', scenarioId: 5, serviceId: 3, startDatetime: '2026-09-01' };
const runComparison = { compareWithLoadTestResults: [63], loadTestResultId: 64 };
const methodComparison = { compareWithLoadTestResults: [63], loadTestResultId: 64, method: 'GET /cart' };
const methodScenarioPeriod = {
  endDatetime: '2026-09-28',
  method: 'GET /cart',
  protocol: ProtocolType.HTTP,
  scenarioId: 5,
  serviceId: 3,
  startDatetime: '2026-09-01'
};
const resultPeriod = { endDatetime: '2026-09-28', loadTestResultId: 64, scenarioId: 5, startDatetime: '2026-09-01' };
const serviceScope = { scenarioId: 5, serviceId: 3 };
const methodPeriod = {
  protocol: ProtocolType.GRPC,
  endDatetime: '2026-09-28',
  method: 'GET /cart',
  scenarioId: 5,
  serviceId: 3,
  startDatetime: '2026-09-01'
};
const resultFilters = {
  finishedAt: null,
  limit: 20,
  offset: 0,
  scenarioId: 5,
  serviceId: 3,
  startedAt: null,
  triggerCIProjectVersion: null
};

afterEach(() => vi.unstubAllGlobals());

const cases = [
  ['/average-analytics', () => averageAnalyticsOptions(analyticsPeriod)],
  ['/methods-analytics/response-times', () => methodsResponseTimesAnalyticsOptions(analyticsPeriod)],
  ['/methods-analytics/number-of-requests', () => methodsNumberOfRequestsAnalyticsOptions(analyticsPeriod)],
  ['/methods-analytics/requests-per-second', () => methodsRequestsPerSecondAnalyticsOptions(analyticsPeriod)],
  ['/results-analytics/percentiles', () => resultsPercentilesAnalyticsOptions(analyticsPeriod)],
  ['/results-analytics/number-of-requests', () => resultsNumberOfRequestsAnalyticsOptions(analyticsPeriod)],
  ['/results-analytics/requests-per-second', () => resultsRequestsPerSecondAnalyticsOptions(analyticsPeriod)],
  ['/results-analytics/response-times', () => resultsResponseTimesAnalyticsOptions(analyticsPeriod)],
  ['/compares/compare-averages-with-scenario', () => compareAveragesWithScenarioOptions(analyticsPeriod)],
  [
    '/compares/compare-load-test-results-history-response-times',
    () => compareLoadTestResultsHistoryResponseTimesOptions(runComparison)
  ],
  [
    '/compares/compare-load-test-results-history-number-of-users',
    () => compareLoadTestResultsHistoryNumberOfUsersOptions(runComparison)
  ],
  [
    '/compares/compare-load-test-results-history-number-of-requests',
    () => compareLoadTestResultsHistoryNumberOfRequestsOptions(runComparison)
  ],
  [
    '/compares/compare-load-test-results-history-requests-per-second',
    () => compareLoadTestResultsHistoryRequestsPerSecondOptions(runComparison)
  ],
  [
    '/compares/compare-method-results-history-response-times',
    () => compareMethodResultsHistoryResponseTimesOptions(methodComparison)
  ],
  [
    '/compares/compare-method-results-history-number-of-users',
    () => compareMethodResultsHistoryNumberOfUsersOptions(methodComparison)
  ],
  [
    '/compares/compare-method-results-history-number-of-requests',
    () => compareMethodResultsHistoryNumberOfRequestsOptions(methodComparison)
  ],
  [
    '/compares/compare-method-results-history-requests-per-second',
    () => compareMethodResultsHistoryRequestsPerSecondOptions(methodComparison)
  ],
  ['/compares/compare-method-with-scenario', () => compareMethodWithScenarioOptions(methodScenarioPeriod)],
  ['/compares/compare-result-with-averages', () => compareResultWithAveragesOptions(resultPeriod)],
  ['/compares/compare-result-with-results', () => compareResultWithResultsOptions(runComparison)],
  ['/compares/compare-result-with-scenario', () => compareResultWithScenarioOptions({ loadTestResultId: 64 })],
  ['/compare-settings/3', () => compareSettingsOptions(3)],
  ['/integrations/3', () => integrationOptions(3)],
  ['/integrations', () => integrationsOptions({ serviceId: 3 })],
  ['/integrations/short', () => shortIntegrationsOptions({ serviceId: 3 })],
  ['/methods', () => methodsOptions(methodScenarioPeriod)],
  ['/methods/short', () => shortMethodsOptions(serviceScope)],
  ['/methods/details', () => methodDetailsOptions(methodScenarioPeriod)],
  ['/methods/details-percentiles-analytics', () => methodDetailsPercentilesAnalyticsOptions(methodPeriod)],
  ['/methods/details-response-times-analytics', () => methodDetailsResponseTimesAnalyticsOptions(methodPeriod)],
  ['/methods/details-number-of-requests-analytics', () => methodDetailsNumberOfRequestsAnalyticsOptions(methodPeriod)],
  [
    '/methods/details-requests-per-second-analytics',
    () => methodDetailsRequestsPerSecondAnalyticsOptions(methodPeriod)
  ],
  ['/exception-results', () => exceptionResultsOptions({ loadTestResultId: 64 })],
  ['/exception-results/details/137', () => exceptionResultDetailsOptions(137)],
  ['/load-test-results', () => loadTestResultsOptions(resultFilters)],
  ['/load-test-results/details/64', () => loadTestResultDetailsOptions(64, { scenarioId: 5 })],
  ['/load-test-results-history', () => loadTestResultsHistoryOptions({ loadTestResultId: 64 })],
  ['/method-results', () => methodResultsOptions({ loadTestResultId: 64 })],
  ['/method-results/details/358', () => methodResultDetailsOptions(358, { scenarioId: 5 })],
  ['/method-results-history', () => methodResultsHistoryOptions({ methodResultId: 358 })],
  ['/ratio-results/64', () => ratioResultsOptions(64)],
  ['/scenario-settings/5', () => scenarioSettingsOptions(5)],
  ['/scenarios/5', () => scenarioOptions(5)],
  ['/scenarios', () => scenariosOptions({ serviceId: 3 })],
  ['/scenarios/details/5', () => scenarioDetailsOptions(5)],
  ['/services/3', () => serviceOptions(3)],
  ['/services', () => servicesOptions()],
  ['/services/details/3', () => serviceDetailsOptions(3)]
] as const;

it.each(cases)('loads and caches %s through its entity API', async (path, options) => {
  const client = new QueryClient();
  const fixture =
    path === '/exception-results/details/137'
      ? { details: { id: 137, message: 'Timeout', numberOfExceptions: 1, details: 'Request timed out' } }
      : responses[path];
  const response = Response.json(fixture);
  const payload = await response.clone().json();
  const fetchMock = vi.fn().mockResolvedValue(response);
  vi.stubGlobal('fetch', fetchMock);
  const query = options();
  const value = await client.fetchQuery(query as FetchQueryOptions);
  expect(client.getQueryData(query.queryKey)).toEqual(value);
  const url = new URL((fetchMock.mock.calls[0][0] as Request).url);
  expect(url.href.split('?')[0]).toBe(new URL(SettingsManager.apiUrl + path, window.location.origin).href);
  if (path.startsWith('/methods/details-')) expect(url.searchParams.get('protocol')).toBe(ProtocolType.GRPC);
  if (url.searchParams.has('serviceId')) expect(url.searchParams.get('serviceId')).toBe('3');
  expect(payload).toMatchObject(value as object);
  client.clear();
});

it('keeps simultaneous filtered results separate when responses arrive out of order', async () => {
  const client = new QueryClient();
  const pending = Promise.withResolvers<Response>();
  const methods = (method: string) => ({ methods: [{ ...responses['/methods'].methods[0], method }] });
  vi.stubGlobal(
    'fetch',
    vi
      .fn()
      .mockReturnValueOnce(pending.promise)
      .mockResolvedValueOnce(Response.json(methods('second')))
  );
  const first = methodsOptions({ ...methodScenarioPeriod, method: 'first' });
  const second = methodsOptions({ ...methodScenarioPeriod, method: 'second' });
  const older = client.fetchQuery(first);
  await client.fetchQuery(second);
  pending.resolve(Response.json(methods('first')));
  await older;
  expect(client.getQueryData(first.queryKey)).toEqual(methods('first'));
  expect(client.getQueryData(second.queryKey)).toEqual(methods('second'));
  client.clear();
});

it('aborts the HTTP request when the query is cancelled', async () => {
  const client = new QueryClient();
  const fetchMock = vi.fn(
    (request: Request) =>
      new Promise<Response>((_resolve, reject) => {
        request.signal.addEventListener('abort', () => reject(request.signal.reason), { once: true });
      })
  );
  vi.stubGlobal('fetch', fetchMock);
  const options = servicesOptions();
  const promise = client.fetchQuery(options);
  const rejected = expect(promise).rejects.toThrow();
  await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
  await client.cancelQueries({ queryKey: options.queryKey });
  await rejected;
  expect(fetchMock.mock.calls[0][0].signal.aborted).toBe(true);
  expect(client.getQueryData(options.queryKey)).toBeUndefined();
  client.clear();
});

it('rejects malformed history before it reaches the cache', async () => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(
      Response.json({
        results: [{ ...responses['/load-test-results-history'].results[0], averageResponseTime: null }]
      })
    )
  );
  const query = loadTestResultsHistoryOptions({ loadTestResultId: 64 });
  await expect(client.fetchQuery(query)).rejects.toThrow();
  expect(client.getQueryData(query.queryKey)).toBeUndefined();
  client.clear();
});
