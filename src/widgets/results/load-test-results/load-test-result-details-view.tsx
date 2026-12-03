import { FC } from 'react';

import { MetricName } from '@/entities/metric/types/base';
import { PercentilesTable } from '@/entities/metric/ui/tables/percentiles/percentiles-table';
import { useLoadTestResultDetailsQuery } from '@/entities/result';
import { getLoadTestResultDates, getLoadTestResultDuration, getLoadTestResultTitle } from '@/entities/result/lib/utils';
import { INITIAL_LOAD_TEST_RESULTS } from '@/entities/result/model/load-test-results/initial-state';
import { LoadTestResultLabelsView } from '@/entities/result/ui/labels/load-test-results/load-test-result-labels-view';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { BaseInfoRowView } from '@/shared/ui/views/base-info-row-view';
import { WidgetInfoRowsView } from '@/shared/ui/views/widget-info-rows-view';
import { WidgetView } from '@/shared/ui/views/widget-view';

type LoadTestResultDetailsViewProps = {
  loadTestResultId: number;
};

const LoadTestResultDetailsView: FC<LoadTestResultDetailsViewProps> = ({ loadTestResultId }) => {
  const scenario = useSelectedScenario();

  const loadTestResultDetailsQuery = useLoadTestResultDetailsQuery(
    loadTestResultId,
    { scenarioId: scenario.id },
    { enabled: Boolean(loadTestResultId) }
  );
  const details = loadTestResultDetailsQuery.data?.details ?? INITIAL_LOAD_TEST_RESULTS.loadTestResultDetails;

  return (
    <WidgetView
      title={getLoadTestResultTitle(details)}
      sx={{ mt: 3 }}
      loading={loadTestResultDetailsQuery.isFetching}
      label={<LoadTestResultLabelsView result={details} />}
    >
      <WidgetInfoRowsView>
        <BaseInfoRowView name={'Time range'} value={getLoadTestResultDates(details)} />
        <BaseInfoRowView name={'Duration'} value={getLoadTestResultDuration(details)} />
        <BaseInfoRowView name={MetricName.NumberOfUsers} value={details.numberOfUsers} />
        <BaseInfoRowView name={MetricName.NumberOfRequests} value={details.numberOfRequests} />
        <BaseInfoRowView name={MetricName.RequestsPerSecond} value={details.requestsPerSecond} />
        <BaseInfoRowView name={MetricName.NumberOfFailures} value={details.numberOfFailures} />
        <BaseInfoRowView name={MetricName.FailuresPerSecond} value={details.failuresPerSecond} />
        <BaseInfoRowView name={MetricName.MaxResponseTime} value={details.maxResponseTime} />
        <BaseInfoRowView name={MetricName.MinResponseTime} value={details.minResponseTime} />
        <BaseInfoRowView name={MetricName.MedianResponseTime} value={details.medianResponseTime} />
        <BaseInfoRowView name={MetricName.AverageResponseTime} value={details.averageResponseTime} />
        <BaseInfoRowView name={'Comment'} value={details.comment} />
      </WidgetInfoRowsView>
      <PercentilesTable percentiles={details} />
    </WidgetView>
  );
};

export default LoadTestResultDetailsView;
