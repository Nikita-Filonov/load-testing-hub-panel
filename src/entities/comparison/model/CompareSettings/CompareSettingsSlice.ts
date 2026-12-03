import { INITIAL_COMPARE_SETTINGS } from './InitialState';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CompareWidgetSettings, CompareWidgetType } from '@/entities/comparison/types/CompareTableSettings';

type SetCompareWidgetSettings = {
  type: CompareWidgetType;
  settings: CompareWidgetSettings;
};

export const compareSettingsSlice = createSlice({
  name: 'compareSettings',
  initialState: { compareWidgetsSettings: INITIAL_COMPARE_SETTINGS.compareWidgetsSettings },
  reducers: {
    setCompareWidgetSettings: (state, action: PayloadAction<SetCompareWidgetSettings>) => {
      state.compareWidgetsSettings = {
        ...state.compareWidgetsSettings,
        [action.payload.type]: action.payload.settings
      };
    }
  }
});

export const { setCompareWidgetSettings } = compareSettingsSlice.actions;

export default compareSettingsSlice.reducer;
