import { useSelector } from 'react-redux';
import type { ReduxState } from '@/entities/preferences/model/redux-state';

export function useSelectedScenario() {
  return useSelector((state: ReduxState) => state.scenarios.scenario);
}
