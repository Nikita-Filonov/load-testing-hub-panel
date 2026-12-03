import { FC } from 'react';
import { LoadTestsResultsCompareMenu } from '@/features/result/ui/menus/load-tests-results/load-tests-results-compare-menu';
import BaseLoadTestResultDetailsToolbarView from './base-load-test-result-details-toolbar-view';

type LoadTestResultDetailsToolbarViewProps = {
  loadTestResultId: number;
};

export const LoadTestResultDetailsToolbarView: FC<LoadTestResultDetailsToolbarViewProps> = ({ loadTestResultId }) => {
  return (
    <BaseLoadTestResultDetailsToolbarView
      title={'Load tests result details'}
      actions={[{ content: <LoadTestsResultsCompareMenu loadTestResultId={loadTestResultId} /> }]}
    />
  );
};
