import { useCompareMethodResultsHistoryCharts } from './use-compare-method-results-history-charts';
import { FC } from 'react';
import { ChartWidgetType } from '@/entities/preferences/types/chart-settings';
import { ComparisonHistoryCharts } from '../comparison-history-charts';
import { getMethodLabel } from '@/entities/method/lib/utils';
import { ProtocolType } from '@/entities/result/types/method-results';

type Props = {
  method: string;
  protocol: ProtocolType;
  loadTestResultId: number;
  compareWithLoadTestResults: number[];
};

export const CompareMethodResultsHistoryChartsView: FC<Props> = (props) => {
  const { method, protocol, loadTestResultId, compareWithLoadTestResults } = props;

  const charts = useCompareMethodResultsHistoryCharts({
    method,
    protocol,
    loadTestResultId,
    compareWithLoadTestResults
  });

  if (compareWithLoadTestResults.length === 0) {
    return null;
  }

  return (
    <ComparisonHistoryCharts
      type={ChartWidgetType.CompareMethodResultsHistoryCharts}
      title={`Comparison charts for ${getMethodLabel({ method, protocol })} method`}
      charts={charts}
    />
  );
};
