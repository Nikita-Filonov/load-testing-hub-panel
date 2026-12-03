import Box from '@mui/material/Box';
import { FC } from 'react';

import { useMethodResultsQuery } from '@/entities/result';
import { INITIAL_METHOD_RESULTS } from '@/entities/result/model/MethodResults/InitialState';

import MethodResultsPercentilesView from './MethodResultsPercentilesView';
import MethodResultsStatisticsView from './MethodResultsStatisticsView';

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
