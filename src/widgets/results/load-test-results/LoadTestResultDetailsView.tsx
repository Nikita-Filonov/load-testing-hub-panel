import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { useQuery } from '@tanstack/react-query';
import { loadTestResultsApi } from '@/entities/result/api/load-test-results-api';
import { INITIAL_LOAD_TEST_RESULTS } from '@/entities/result/model/LoadTestResults/InitialState';
import { WidgetView } from '@/shared/ui/views/WidgetView';
import { WidgetInfoRowsView } from '@/shared/ui/views/WidgetInfoRowsView';
import { FC } from 'react';
import { BaseInfoRowView } from '@/shared/ui/views/BaseInfoRowView';
import { getLoadTestResultDates, getLoadTestResultDuration, getLoadTestResultTitle } from '@/entities/result/lib/Utils';
import { LoadTestResultLabelsView } from '@/entities/result/ui/labels/LoadTestResults/LoadTestResultLabelsView';
import { MetricName } from '@/entities/metric/types/Base';
import { PercentilesTable } from '@/entities/metric/ui/tables/percentiles/PercentilesTable';

type LoadTestResultDetailsViewProps = {
  loadTestResultId: number;
};

const LoadTestResultDetailsView: FC<LoadTestResultDetailsViewProps> = ({ loadTestResultId }) => {
  const scenario = useSelectedScenario();

  const loadTestResultDetailsQuery = useQuery({
    ...loadTestResultsApi.getLoadTestResultDetails(loadTestResultId, { scenarioId: scenario.id }),
    enabled: Boolean(loadTestResultId)
  });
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
