import Box from '@mui/material/Box';
import { FC } from 'react';

import { useMethodResultsQuery } from '@/entities/result';
import { INITIAL_METHOD_RESULTS } from '@/entities/result/model/method-results/initial-state';

import MethodResultsPercentilesView from './method-results-percentiles-view';
import MethodResultsStatisticsView from './method-results-statistics-view';

type MethodResultsViewProps = {
  loadTestResultId: number;
};

const MethodResultsView: FC<MethodResultsViewProps> = ({ loadTestResultId }) => {
  const methodResultsQuery = useMethodResultsQuery({ loadTestResultId }, { enabled: Boolean(loadTestResultId) });
  const results = methodResultsQuery.data?.results ?? INITIAL_METHOD_RESULTS.methodResults;

  return (
    <Box>
      <MethodResultsStatisticsView results={results} loading={methodResultsQuery.isFetching} />
      <MethodResultsPercentilesView results={results} loading={methodResultsQuery.isFetching} />
    </Box>
  );
};

export default MethodResultsView;
