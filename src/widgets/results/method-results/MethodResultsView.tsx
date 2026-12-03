import { useQuery } from '@tanstack/react-query';
import { methodResultsApi } from '@/entities/result/api/method-results-api';
import { INITIAL_METHOD_RESULTS } from '@/entities/result/model/MethodResults/InitialState';
import { FC } from 'react';
import MethodResultsPercentilesView from './MethodResultsPercentilesView';
import MethodResultsStatisticsView from './MethodResultsStatisticsView';
import Box from '@mui/material/Box';

type MethodResultsViewProps = {
  loadTestResultId: number;
};

const MethodResultsView: FC<MethodResultsViewProps> = ({ loadTestResultId }) => {
  const methodResultsQuery = useQuery({
    ...methodResultsApi.getMethodResults({ loadTestResultId }),
    enabled: Boolean(loadTestResultId)
  });
  const results = methodResultsQuery.data?.results ?? INITIAL_METHOD_RESULTS.methodResults;

  return (
    <Box>
      <MethodResultsStatisticsView results={results} loading={methodResultsQuery.isFetching} />
      <MethodResultsPercentilesView results={results} loading={methodResultsQuery.isFetching} />
    </Box>
  );
};

export default MethodResultsView;
