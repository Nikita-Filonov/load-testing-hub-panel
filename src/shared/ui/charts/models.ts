import { AxisValueFormatterContext } from '@mui/x-charts/models';

export interface LineChartYAxis {
  data: (null | number)[];
  label: string;
  color?: string;
  connectNulls?: boolean;
  valueFormatter?: (value: null | number) => string | null;
}

export interface LineChartXAxis<T> {
  data: T[];
  scaleType: 'time' | 'band';
  valueFormatter?: (value: T, context: AxisValueFormatterContext) => string;
}
