import { useCompareLoadTestResultsHistoryCharts } from './use-compare-load-test-results-history-charts';
import { FC } from 'react';
import { ChartWidgetType } from '@/entities/preferences/types/chart-settings';
import { ComparisonHistoryCharts } from '../comparison-history-charts';

type Props = {
  loadTestResultId: number;
  compareWithLoadTestResults: number[];
};

export const CompareLoadTestResultsHistoryChartsView: FC<Props> = (props) => {
  const { loadTestResultId, compareWithLoadTestResults } = props;

  const charts = useCompareLoadTestResultsHistoryCharts({ loadTestResultId, compareWithLoadTestResults });

  if (compareWithLoadTestResults.length === 0) {
    return null;
  }

  return (
    <ComparisonHistoryCharts
      type={ChartWidgetType.CompareLoadTestResultsHistoryCharts}
      title={'Comparison charts'}
      charts={charts}
      defaultClose
    />
  );
};
