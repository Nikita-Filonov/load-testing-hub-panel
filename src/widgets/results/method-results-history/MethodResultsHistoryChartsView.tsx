import { FC, Fragment } from 'react';

import { ChartType } from '@/entities/preferences/types/ChartSettings';
import { useMethodResultsHistoryQuery } from '@/entities/result';
import { INITIAL_METHOD_RESULTS_HISTORY } from '@/entities/result/model/MethodResultsHistory/InitialState';
import { NumberOfRequestsLineChartView } from '@/features/metric/ui/charts/NumberOfRequestsLineChartView';
import { NumberOfUsersLineChartView } from '@/features/metric/ui/charts/NumberOfUsersLineChartView';
import { PercentilesLineChartView } from '@/features/metric/ui/charts/PercentilesLineChartView';
import { RequestsPerSecondLineChartView } from '@/features/metric/ui/charts/RequestsPerSecondLineChartView';
import { ResponseTimesLineChartView } from '@/features/metric/ui/charts/ResponseTimesLineChartView';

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
