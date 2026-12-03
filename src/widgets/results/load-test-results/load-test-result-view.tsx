import { LoadTestResult } from '@/entities/result/types/load-test-results';
import { FC } from 'react';
import { Grid, Typography } from '@mui/material';
import { getLoadTestResultDates, getLoadTestResultDuration } from '@/entities/result/lib/utils';
import { NumberOfRequestsProgress } from '@/entities/result/ui/progress/number-of-requests-progress';
import { LoadTestResultTitleLink } from '@/entities/result/ui/links/load-test-results/load-test-result-title-link';
import { LoadTestResultViewMenu } from '@/features/result/ui/menus/load-tests-results/load-test-result-view-menu';
import { BasePaper } from '@/shared/ui/views/base-paper';
import { LoadTestResultLabelsView } from '@/entities/result/ui/labels/load-test-results/load-test-result-labels-view';
import { LoadTestResultJobButton } from '@/features/result/ui/buttons/load-test-results/load-test-result-job-button';
import { MetricName } from '@/entities/metric/types/base';

type LoadTestResultViewProps = {
  result: LoadTestResult;
  onSetComment: (result: LoadTestResult) => void;
  onScenarioDetails: (result: LoadTestResult) => void;
};

export const LoadTestResultView: FC<LoadTestResultViewProps> = (props) => {
  const { result, onSetComment, onScenarioDetails } = props;

  return (
    <BasePaper sx={{ mb: 3 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 10 }} sx={{ display: 'flex', alignItems: 'center' }}>
          <LoadTestResultTitleLink result={result} />
        </Grid>
        <Grid size={{ xs: 2 }} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <LoadTestResultViewMenu result={result} onSetComment={onSetComment} onScenarioDetails={onScenarioDetails} />
        </Grid>
        <Grid size={{ xs: 6 }}>
          <Typography variant={'body2'}>
            <b>{MetricName.RequestsPerSecond}:</b> {result.requestsPerSecond}
          </Typography>
        </Grid>
        <Grid size={{ xs: 6 }} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <NumberOfRequestsProgress
            requests={result.numberOfRequests}
            failures={result.numberOfFailures}
            requestsTitle={MetricName.NumberOfRequests}
            failuresTitle={MetricName.NumberOfFailures}
          />
        </Grid>
        <Grid size={{ xs: 6 }}>
          <Typography variant={'body2'}>
            <b>{MetricName.NumberOfUsers}:</b> {result.numberOfUsers}
          </Typography>
        </Grid>
        <Grid size={{ xs: 6 }} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Typography variant={'caption'}>
            {getLoadTestResultDates(result)}, {getLoadTestResultDuration(result)}
          </Typography>
        </Grid>
        {result.comment && (
          <Grid size={{ xs: 12 }} sx={{ display: 'flex' }}>
            <Typography variant={'body2'}>
              <b>Comment:</b> {result.comment}
            </Typography>
          </Grid>
        )}
        <Grid size={{ xs: 10 }} sx={{ display: 'flex', alignItems: 'center' }}>
          <LoadTestResultLabelsView result={result} />
        </Grid>
        <Grid size={{ xs: 2 }} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <LoadTestResultJobButton result={result} />
        </Grid>
      </Grid>
    </BasePaper>
  );
};
