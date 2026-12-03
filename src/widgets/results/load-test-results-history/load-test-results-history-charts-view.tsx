import { FC, Fragment } from 'react';

import { ChartType } from '@/entities/preferences/types/chart-settings';
import { useLoadTestResultsHistoryQuery } from '@/entities/result';
import { INITIAL_LOAD_TEST_RESULTS_HISTORY } from '@/entities/result/model/load-test-results-history/initial-state';
import { NumberOfRequestsLineChartView } from '@/features/metric/ui/charts/number-of-requests-line-chart-view';
import { NumberOfUsersLineChartView } from '@/features/metric/ui/charts/number-of-users-line-chart-view';
import { PercentilesLineChartView } from '@/features/metric/ui/charts/percentiles-line-chart-view';
import { RequestsPerSecondLineChartView } from '@/features/metric/ui/charts/requests-per-second-line-chart-view';
import { ResponseTimesLineChartView } from '@/features/metric/ui/charts/response-times-line-chart-view';

type Props = {
  loadTestResultId: number;
};

const LoadTestResultsHistoryChartsView: FC<Props> = ({ loadTestResultId }) => {
  const loadTestResultsHistoryQuery = useLoadTestResultsHistoryQuery(
    { loadTestResultId },
    { enabled: Boolean(loadTestResultId) }
  );
  const history = loadTestResultsHistoryQuery.data?.results ?? INITIAL_LOAD_TEST_RESULTS_HISTORY.loadTestResultsHistory;

  return (
    <Fragment>
      <RequestsPerSecondLineChartView
        type={ChartType.LoadTestResultsHistoryRequestsPerSecondLineChart}
        data={history}
        loading={loadTestResultsHistoryQuery.isFetching}
      />
      <NumberOfRequestsLineChartView
        type={ChartType.LoadTestResultsHistoryNumberOfRequestsLineChart}
        data={history}
        loading={loadTestResultsHistoryQuery.isFetching}
      />
      <ResponseTimesLineChartView
        type={ChartType.LoadTestResultsHistoryResponseTimesLineChart}
        data={history}
        loading={loadTestResultsHistoryQuery.isFetching}
      />
      <PercentilesLineChartView
        type={ChartType.LoadTestResultsHistoryPercentilesLineChart}
        data={history}
        title={'Percentiles (ms)'}
        loading={loadTestResultsHistoryQuery.isFetching}
      />
      <NumberOfUsersLineChartView
        type={ChartType.LoadTestResultsHistoryNumberOfUsersLineChart}
        data={history}
        loading={loadTestResultsHistoryQuery.isFetching}
      />
    </Fragment>
  );
};

export default LoadTestResultsHistoryChartsView;
