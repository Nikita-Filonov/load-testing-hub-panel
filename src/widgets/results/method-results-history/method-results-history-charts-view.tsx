import { FC, Fragment } from 'react';

import { ChartType } from '@/entities/preferences/types/chart-settings';
import { useMethodResultsHistoryQuery } from '@/entities/result';
import { INITIAL_METHOD_RESULTS_HISTORY } from '@/entities/result/model/method-results-history/initial-state';
import { NumberOfRequestsLineChartView } from '@/features/metric/ui/charts/number-of-requests-line-chart-view';
import { NumberOfUsersLineChartView } from '@/features/metric/ui/charts/number-of-users-line-chart-view';
import { PercentilesLineChartView } from '@/features/metric/ui/charts/percentiles-line-chart-view';
import { RequestsPerSecondLineChartView } from '@/features/metric/ui/charts/requests-per-second-line-chart-view';
import { ResponseTimesLineChartView } from '@/features/metric/ui/charts/response-times-line-chart-view';

type Props = {
  methodResultId: number;
};

const MethodResultsHistoryChartsView: FC<Props> = ({ methodResultId }) => {
  const methodResultsHistoryQuery = useMethodResultsHistoryQuery(
    { methodResultId },
    { enabled: Boolean(methodResultId) }
  );
  const history = methodResultsHistoryQuery.data?.results ?? INITIAL_METHOD_RESULTS_HISTORY.methodResultsHistory;

  return (
    <Fragment>
      <RequestsPerSecondLineChartView
        type={ChartType.MethodResultsHistoryRequestsPerSecondLineChart}
        data={history}
        loading={methodResultsHistoryQuery.isFetching}
      />
      <NumberOfRequestsLineChartView
        type={ChartType.MethodResultsHistoryNumberOfRequestsLineChart}
        data={history}
        loading={methodResultsHistoryQuery.isFetching}
      />
      <ResponseTimesLineChartView
        type={ChartType.MethodResultsHistoryResponseTimesLineChart}
        data={history}
        loading={methodResultsHistoryQuery.isFetching}
      />
      <PercentilesLineChartView
        type={ChartType.MethodResultsHistoryPercentilesLineChart}
        data={history}
        title={'Percentiles (ms)'}
        loading={methodResultsHistoryQuery.isFetching}
      />
      <NumberOfUsersLineChartView
        type={ChartType.MethodResultsHistoryNumberOfUsersLineChart}
        data={history}
        loading={methodResultsHistoryQuery.isFetching}
      />
    </Fragment>
  );
};

export default MethodResultsHistoryChartsView;
