import { useCompareMethodResultsHistoryCharts } from './use-compare-method-results-history-charts';
import { FC } from 'react';
import { ChartWidgetType } from '@/entities/preferences/types/ChartSettings';
import { ComparisonHistoryCharts } from '../ComparisonHistoryCharts';
import { getMethodLabel } from '@/entities/method/lib/Utils';
import { ProtocolType } from '@/entities/result/types/MethodResults';

type Props = {
  method: string;
  protocol: ProtocolType;
  loadTestResultId: number;
  compareWithLoadTestResults: number[];
};

export const CompareMethodResultsHistoryChartsView: FC<Props> = (props) => {
  const { method, protocol, loadTestResultId, compareWithLoadTestResults } = props;

  const charts = useCompareMethodResultsHistoryCharts({ method, loadTestResultId, compareWithLoadTestResults });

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
