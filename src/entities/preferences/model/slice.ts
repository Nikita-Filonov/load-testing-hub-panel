import { CoreInitialState, INITIAL_CORE } from './initial-state';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ThemeSettings } from '@/entities/preferences/types/theme';
import { TableSettings, TableType } from '@/entities/preferences/types/table-settings';
import {
  ChartSettings,
  ChartType,
  ChartWidgetSettings,
  ChartWidgetType
} from '@/entities/preferences/types/chart-settings';

type SetTableSettings<Data> = {
  type: TableType;
  settings: TableSettings<Data>;
};

type SetChartSettings<Data> = {
  type: ChartType;
  settings: ChartSettings<Data>;
};

type SetChartWidgetSettings<Data> = {
  type: ChartWidgetType;
  settings: ChartWidgetSettings<Data>;
};

export const slice = createSlice({
  name: 'core',
  initialState: INITIAL_CORE,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeSettings>) => {
      state.theme = action.payload;
    },
    setTableSettings: <Data>(state: CoreInitialState, action: PayloadAction<SetTableSettings<Data>>) => {
      state.tableSettings[action.payload.type] = action.payload.settings as never;
    },
    setChartSettings: <Data>(state: CoreInitialState, action: PayloadAction<SetChartSettings<Data>>) => {
      state.chartSettings[action.payload.type] = action.payload.settings as never;
    },
    setChartWidgetSettings: <Data>(state: CoreInitialState, action: PayloadAction<SetChartWidgetSettings<Data>>) => {
      state.chartWidgetSettings[action.payload.type] = action.payload.settings as never;
    }
  }
});

export const { setTheme, setTableSettings, setChartSettings, setChartWidgetSettings } = slice.actions;

export default slice.reducer;
