import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Scenario } from '@/entities/scenario/types/scenarios';
import { INITIAL_SCENARIOS } from './initial-state';

export const selection = { scenario: INITIAL_SCENARIOS.scenario };

const slice = createSlice({
  name: 'scenarios',
  initialState: selection,
  reducers: {
    setScenario: (state, action: PayloadAction<Scenario>) => {
      state.scenario = action.payload;
    },
    updateScenario: (state, action: PayloadAction<Scenario>) => {
      if (state.scenario.id === action.payload.id) state.scenario = action.payload;
    },
    deleteScenario: (state, action: PayloadAction<{ scenarioId: number }>) => {
      if (state.scenario.id === action.payload.scenarioId) return selection;
    },
    clearScenariosState: () => selection
  }
});

export const { setScenario, updateScenario, deleteScenario, clearScenariosState } = slice.actions;
export default slice.reducer;
