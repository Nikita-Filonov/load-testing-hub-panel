import { Scenario, ScenarioDetails } from '@/entities/scenario/types/Scenarios';

export type ScenariosInitialState = {
  scenario: Scenario;
  scenarios: Scenario[];
  scenarioDetails: ScenarioDetails;
};

const DEFAULT_SCENARIO: Scenario = {
  id: 0,
  name: '',
  tags: [],
  version: ''
};

export const INITIAL_SCENARIOS: ScenariosInitialState = {
  scenario: DEFAULT_SCENARIO,
  scenarios: [],
  scenarioDetails: {
    ...DEFAULT_SCENARIO,
    file: '',
    ratioTotal: [],
    ratioPerClass: [],
    numberOfUsers: 0,
    runtimeDuration: ''
  }
};
