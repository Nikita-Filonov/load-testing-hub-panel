import responses from '../../src/test/fixtures/api-responses.json' with { type: 'json' };

export const checkout = responses['/services/3'].service;
export const payments = responses['/services'].services[1];
export const baseline = responses['/scenarios/5'].scenario;
export const regression = responses['/scenarios'].scenarios[1];
export const currentRun = responses['/load-test-results'].items[0];
export const previousRun = responses['/load-test-results'].items[1];
export const cart = responses['/methods'].methods[0];
export const shipping = responses['/methods'].methods[2];
export const grafana = responses['/integrations/3'].integration;
export const kibana = responses['/integrations'].integrations[1];
export const scenarioTargets = responses['/scenario-settings/5'].settings;
export const compareSettings = responses['/compare-settings/3'].settings;

export function createDemoData() {
  const data = structuredClone(responses);
  // The earlier run must agree across the result list, details and comparison fixtures.
  data['/load-test-results/details/64'].details.compare.previousId = previousRun.id;
  return data;
}
