import { useQuery } from '@tanstack/react-query';
import { methodResultsHistoryApi } from '@/entities/result/api/method-results-history-api';
import { INITIAL_METHOD_RESULTS_HISTORY } from '@/entities/result/model/MethodResultsHistory/InitialState';
import { FC, Fragment } from 'react';
import { PercentilesLineChartView } from '@/features/metric/ui/charts/PercentilesLineChartView';
import { NumberOfRequestsLineChartView } from '@/features/metric/ui/charts/NumberOfRequestsLineChartView';
import { NumberOfUsersLineChartView } from '@/features/metric/ui/charts/NumberOfUsersLineChartView';
import { ResponseTimesLineChartView } from '@/features/metric/ui/charts/ResponseTimesLineChartView';
import { RequestsPerSecondLineChartView } from '@/features/metric/ui/charts/RequestsPerSecondLineChartView';
import { ChartType } from '@/entities/preferences/types/ChartSettings';

type Props = {
  methodResultId: number;
};

const MethodResultsHistoryChartsView: FC<Props> = ({ methodResultId }) => {
  const methodResultsHistoryQuery = useQuery({
    ...methodResultsHistoryApi.getMethodResultsHistory({ methodResultId }),
    enabled: Boolean(methodResultId)
  });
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
