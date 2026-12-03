import { expect, it, vi, afterEach } from 'vitest';
import { QueryClient, type FetchQueryOptions } from '@tanstack/react-query';
import { ProtocolType } from '@/entities/result/types/MethodResults';
import { SettingsManager } from '@/shared/config/Config';
import { averageAnalyticsApi } from '@/entities/analytics/api/average-analytics-api';
import { methodsAnalyticsApi } from '@/entities/analytics/api/methods-analytics-api';
import { resultsAnalyticsApi } from '@/entities/analytics/api/results-analytics-api';
import { compareAveragesWithScenarioApi } from '@/entities/comparison/api/compare-averages-with-scenario-api';
import { compareLoadTestResultsHistoryApi } from '@/entities/comparison/api/compare-load-test-results-history-api';
import { compareMethodResultsHistoryApi } from '@/entities/comparison/api/compare-method-results-history-api';
import { compareMethodWithScenarioApi } from '@/entities/comparison/api/compare-method-with-scenario-api';
import { compareResultWithAveragesApi } from '@/entities/comparison/api/compare-result-with-averages-api';
import { compareResultWithResultsApi } from '@/entities/comparison/api/compare-result-with-results-api';
import { compareResultWithScenarioApi } from '@/entities/comparison/api/compare-result-with-scenario-api';
import { compareSettingsApi } from '@/entities/comparison/api/compare-settings-api';
import { integrationsApi } from '@/entities/integration/api/integrations-api';
import { methodsApi } from '@/entities/method/api/methods-api';
import { exceptionResultsApi } from '@/entities/result/api/exception-results-api';
import { loadTestResultsApi } from '@/entities/result/api/load-test-results-api';
import { loadTestResultsHistoryApi } from '@/entities/result/api/load-test-results-history-api';
import { methodResultsApi } from '@/entities/result/api/method-results-api';
import { methodResultsHistoryApi } from '@/entities/result/api/method-results-history-api';
import { ratioResultsApi } from '@/entities/result/api/ratio-results-api';
import { scenarioSettingsApi } from '@/entities/scenario/api/scenario-settings-api';
import { scenariosApi } from '@/entities/scenario/api/scenarios-api';
import { servicesApi } from '@/entities/service/api/services-api';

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
  ['/average-analytics', () => averageAnalyticsApi.getAverageAnalytics(analyticsPeriod)],
  ['/methods-analytics/response-times', () => methodsAnalyticsApi.getResponseTimesAnalytics(analyticsPeriod)],
  ['/methods-analytics/number-of-requests', () => methodsAnalyticsApi.getNumberOfRequestsAnalytics(analyticsPeriod)],
  ['/methods-analytics/requests-per-second', () => methodsAnalyticsApi.getRequestsPerSecondAnalytics(analyticsPeriod)],
  ['/results-analytics/percentiles', () => resultsAnalyticsApi.getPercentilesAnalytics(analyticsPeriod)],
  ['/results-analytics/number-of-requests', () => resultsAnalyticsApi.getNumberOfRequestsAnalytics(analyticsPeriod)],
  ['/results-analytics/requests-per-second', () => resultsAnalyticsApi.getRequestsPerSecondAnalytics(analyticsPeriod)],
  ['/results-analytics/response-times', () => resultsAnalyticsApi.getResponseTimesAnalytics(analyticsPeriod)],
  [
    '/compares/compare-averages-with-scenario',
    () => compareAveragesWithScenarioApi.getCompareAveragesWithScenario(analyticsPeriod)
  ],
  [
    '/compares/compare-load-test-results-history-response-times',
    () => compareLoadTestResultsHistoryApi.getCompareLoadTestResultsHistoryResponseTimes(runComparison)
  ],
  [
    '/compares/compare-load-test-results-history-number-of-users',
    () => compareLoadTestResultsHistoryApi.getCompareLoadTestResultsHistoryNumberOfUsers(runComparison)
  ],
  [
    '/compares/compare-load-test-results-history-number-of-requests',
    () => compareLoadTestResultsHistoryApi.getCompareLoadTestResultsHistoryNumberOfRequests(runComparison)
  ],
  [
    '/compares/compare-load-test-results-history-requests-per-second',
    () => compareLoadTestResultsHistoryApi.getCompareLoadTestResultsHistoryRequestsPerSecond(runComparison)
  ],
  [
    '/compares/compare-method-results-history-response-times',
    () => compareMethodResultsHistoryApi.getCompareMethodResultsHistoryResponseTimes(methodComparison)
  ],
  [
    '/compares/compare-method-results-history-number-of-users',
    () => compareMethodResultsHistoryApi.getCompareMethodResultsHistoryNumberOfUsers(methodComparison)
  ],
  [
    '/compares/compare-method-results-history-number-of-requests',
    () => compareMethodResultsHistoryApi.getCompareMethodResultsHistoryNumberOfRequests(methodComparison)
  ],
  [
    '/compares/compare-method-results-history-requests-per-second',
    () => compareMethodResultsHistoryApi.getCompareMethodResultsHistoryRequestsPerSecond(methodComparison)
  ],
  [
    '/compares/compare-method-with-scenario',
    () => compareMethodWithScenarioApi.getCompareMethodWithScenario(methodScenarioPeriod)
  ],
  [
    '/compares/compare-result-with-averages',
    () => compareResultWithAveragesApi.getCompareResultWithAverages(resultPeriod)
  ],
  [
    '/compares/compare-result-with-results',
    () => compareResultWithResultsApi.getCompareResultWithResults(runComparison)
  ],
  [
    '/compares/compare-result-with-scenario',
    () => compareResultWithScenarioApi.getCompareResultWithScenario({ loadTestResultId: 64 })
  ],
  ['/compare-settings/3', () => compareSettingsApi.getCompareSettings(3)],
  ['/integrations/3', () => integrationsApi.getIntegration(3)],
  ['/integrations', () => integrationsApi.getIntegrations({ serviceId: 3 })],
  ['/integrations/short', () => integrationsApi.getShortIntegrations({ serviceId: 3 })],
  ['/methods', () => methodsApi.getMethods(methodScenarioPeriod)],
  ['/methods/short', () => methodsApi.getShortMethods(serviceScope)],
  ['/methods/details', () => methodsApi.getMethodDetails(methodScenarioPeriod)],
  ['/methods/details-percentiles-analytics', () => methodsApi.getMethodDetailsPercentilesAnalytics(methodPeriod)],
  ['/methods/details-response-times-analytics', () => methodsApi.getMethodDetailsResponseTimesAnalytics(methodPeriod)],
  [
    '/methods/details-number-of-requests-analytics',
    () => methodsApi.getMethodDetailsNumberOfRequestsAnalytics(methodPeriod)
  ],
  [
    '/methods/details-requests-per-second-analytics',
    () => methodsApi.getMethodDetailsRequestsPerSecondAnalytics(methodPeriod)
  ],
  ['/exception-results', () => exceptionResultsApi.getExceptionResults({ loadTestResultId: 64 })],
  ['/exception-results/details/137', () => exceptionResultsApi.getExceptionResultDetails(137)],
  ['/load-test-results', () => loadTestResultsApi.getLoadTestResults(resultFilters)],
  ['/load-test-results/details/64', () => loadTestResultsApi.getLoadTestResultDetails(64, { scenarioId: 5 })],
  ['/load-test-results-history', () => loadTestResultsHistoryApi.getLoadTestResultsHistory({ loadTestResultId: 64 })],
  ['/method-results', () => methodResultsApi.getMethodResults({ loadTestResultId: 64 })],
  ['/method-results/details/358', () => methodResultsApi.getMethodResultDetails(358, { scenarioId: 5 })],
  ['/method-results-history', () => methodResultsHistoryApi.getMethodResultsHistory({ methodResultId: 358 })],
  ['/ratio-results/64', () => ratioResultsApi.getRatioResults(64)],
  ['/scenario-settings/5', () => scenarioSettingsApi.getScenarioSettings(5)],
  ['/scenarios/5', () => scenariosApi.getScenario(5)],
  ['/scenarios', () => scenariosApi.getScenarios({ serviceId: 3 })],
  ['/scenarios/details/5', () => scenariosApi.getScenarioDetails(5)],
  ['/services/3', () => servicesApi.getService(3)],
  ['/services', () => servicesApi.getServices()],
  ['/services/details/3', () => servicesApi.getServiceDetails(3)]
] as const;

it.each(cases)('loads and caches %s through its entity API', async (path, options) => {
  const client = new QueryClient();
  const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ fixture: path }) });
  vi.stubGlobal('fetch', fetchMock);
  const query = options();
  const value = await client.fetchQuery(query as FetchQueryOptions);
  expect(client.getQueryData(query.queryKey)).toEqual(value);
  const url = new URL(fetchMock.mock.calls[0][0], 'https://panel.example.test');
  expect(url.pathname).toBe(SettingsManager.apiUrl + path);
  if (url.searchParams.has('serviceId')) expect(url.searchParams.get('serviceId')).toBe('3');
  expect(value).toEqual({ fixture: path });
  client.clear();
});

it('keeps simultaneous filtered results separate when responses arrive out of order', async () => {
  const client = new QueryClient();
  const pending = Promise.withResolvers<Response>();
  vi.stubGlobal(
    'fetch',
    vi
      .fn()
      .mockReturnValueOnce(pending.promise)
      .mockResolvedValueOnce(Response.json({ methods: ['second'] }))
  );
  const first = methodsApi.getMethods({ ...methodScenarioPeriod, method: 'first' });
  const second = methodsApi.getMethods({ ...methodScenarioPeriod, method: 'second' });
  const older = client.fetchQuery(first);
  await client.fetchQuery(second);
  pending.resolve(Response.json({ methods: ['first'] }));
  await older;
  expect(client.getQueryData(first.queryKey)).toEqual({ methods: ['first'] });
  expect(client.getQueryData(second.queryKey)).toEqual({ methods: ['second'] });
  client.clear();
});

it('aborts the HTTP request when the query is cancelled', async () => {
  const client = new QueryClient();
  const fetchMock = vi.fn(
    (_url: string, options: RequestInit) =>
      new Promise<Response>((_resolve, reject) => {
        options.signal?.addEventListener('abort', () => reject(options.signal?.reason), { once: true });
      })
  );
  vi.stubGlobal('fetch', fetchMock);
  const options = servicesApi.getServices();
  const promise = client.fetchQuery(options);
  const rejected = expect(promise).rejects.toThrow();
  await client.cancelQueries({ queryKey: options.queryKey });
  await rejected;
  expect(fetchMock.mock.calls[0][1].signal?.aborted).toBe(true);
  expect(client.getQueryData(options.queryKey)).toBeUndefined();
  client.clear();
});
