import { expect, it } from 'vitest';
import { createAppStore } from './store';
import { setService, updateService, deleteService } from '@/entities/service/model/slice';
import { setScenario, updateScenario, deleteScenario } from '@/entities/scenario/model/slice';
import { INITIAL_SCENARIOS } from '@/entities/scenario/model/initial-state';
import responses from '@/test/fixtures/api-responses.json';

it('applies edits and deletes only to the selected service', () => {
  const store = createAppStore(null);
  const service = responses['/services/3'].service;
  store.dispatch(setService(service));
  store.dispatch(updateService({ ...service, name: 'Checkout v2' }));
  store.dispatch(updateService({ ...service, id: 4 }));
  store.dispatch(deleteService({ serviceId: 4 }));
  expect(store.getState().services.service.name).toBe('Checkout v2');
  store.dispatch(deleteService({ serviceId: service.id }));
  expect(store.getState().services.service.id).toBe(0);
});

it('preserves the selected scenario through unrelated changes', () => {
  const store = createAppStore(null);
  const scenario = { ...INITIAL_SCENARIOS.scenario, id: 5, name: 'Baseline' };
  store.dispatch(setScenario(scenario));
  store.dispatch(updateScenario({ ...scenario, name: 'Baseline v2' }));
  store.dispatch(updateScenario({ ...scenario, id: 6 }));
  store.dispatch(deleteScenario({ scenarioId: 6 }));
  expect(store.getState().scenarios.scenario.name).toBe('Baseline v2');
  store.dispatch(deleteScenario({ scenarioId: 5 }));
  expect(store.getState().scenarios.scenario.id).toBe(0);
});
