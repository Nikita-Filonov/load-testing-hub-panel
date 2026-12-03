import { act, render } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { ChartTimeRangeSlider } from '@/entities/metric/ui/sliders/charts/chart-time-range-slider';
import { BaseLineChart } from '@/shared/ui/charts/base-line-chart';
import { CompareResultsHistoryLineChartView } from './compare-history-results-line-chart-view';

vi.mock('@/shared/ui/charts/base-line-chart', () => ({ BaseLineChart: vi.fn(() => null) }));
vi.mock('@/entities/metric/ui/sliders/charts/chart-time-range-slider', () => ({
  ChartTimeRangeSlider: vi.fn(() => null)
}));

function series(title: string, day: number, samples: [number, number][]) {
  return {
    title,
    results: samples.map(([seconds, numberOfUsers]) => ({
      datetime: new Date(Date.UTC(2025, 0, day, 0, 0, seconds)).toISOString(),
      metrics: { numberOfUsers }
    }))
  };
}
const chart = () => vi.mocked(BaseLineChart).mock.lastCall![0];
const slider = () => vi.mocked(ChartTimeRangeSlider).mock.lastCall![0];

it('plots the union of elapsed sample times and slices every series on the same axis', () => {
  const short = series('Current', 1, [
    [10, 2],
    [0, 0]
  ]);
  const long = series('Previous', 7, [
    [0, 5],
    [5, 6],
    [10, 7],
    [20, 8]
  ]);
  const { rerender } = render(<CompareResultsHistoryLineChartView data={[short, long]} metric="numberOfUsers" />);
  expect(chart().xAxis).toHaveLength(1);
  expect(chart().xAxis[0].data).toEqual([0, 5, 10, 20].map((s) => new Date(Date.UTC(2025, 0, 1, 0, 0, s))));
  expect(chart().yAxis.map((s) => s.data)).toEqual([
    [0, null, 2, null],
    [5, 6, 7, 8]
  ]);
  expect(slider().range).toEqual([0, 3]);
  act(() => slider().onRange([1, 3]));
  expect(chart().yAxis.map((s) => s.data)).toEqual([
    [null, 2, null],
    [6, 7, 8]
  ]);

  rerender(<CompareResultsHistoryLineChartView data={[series('Empty', 1, []), short]} metric="numberOfUsers" />);
  expect(slider().range).toEqual([0, 1]);
  expect(chart().yAxis.map((s) => s.data)).toEqual([
    [null, null],
    [0, 2]
  ]);
});
