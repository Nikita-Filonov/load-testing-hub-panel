import { useSelector } from 'react-redux';
import type { ReduxState } from '@/entities/preferences/model/ReduxState';

export function useSelectedScenario() {
  return useSelector((state: ReduxState) => state.scenarios.scenario);
}
