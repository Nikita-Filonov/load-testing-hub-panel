import { Scenario, ScenarioDetails } from '@/entities/scenario/types/Scenarios';
import { ScenarioSettings } from '@/entities/scenario/types/ScenarioSettings';
import { getDefaultScenarioResultSettings } from '@/entities/scenario/lib/Utils';

export type ScenariosInitialState = {
  scenario: Scenario;
  scenarios: Scenario[];
  scenarioDetails: ScenarioDetails;
  scenarioSettings: ScenarioSettings;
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
  },
  scenarioSettings: {
    resultSettings: getDefaultScenarioResultSettings(),
    methodsSettings: []
  }
};
