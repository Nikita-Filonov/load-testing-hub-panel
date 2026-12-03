import { LoadTestResult } from '@/entities/result/types/load-test-results';
import { FC } from 'react';
import { BaseListItem } from '@/shared/ui/list-items/base-list-item';
import Checkbox from '@mui/material/Checkbox';
import { getLoadTestResultDates, getLoadTestResultTitle } from '@/entities/result/lib/utils';
import { NumberOfRequestsProgress } from '@/entities/result/ui/progress/number-of-requests-progress';
import { LoadTestResultListItemMenu } from '@/features/result/ui/menus/load-tests-results/load-test-result-list-item-menu';
import { MetricName } from '@/entities/metric/types/base';

type LoadTestResultListItemProps = {
  selected: boolean;
  result: LoadTestResult;
  onSelectResult: (loadTestResultId: number) => void;
  onScenarioDetails: (result: LoadTestResult) => void;
};

export const LoadTestResultListItem: FC<LoadTestResultListItemProps> = (props) => {
  const { selected, result, onSelectResult, onScenarioDetails } = props;

  const onSelect = () => onSelectResult(result.id);

  return (
    <BaseListItem
      icon={<Checkbox size={'small'} checked={selected} disableRipple />}
      menu={<LoadTestResultListItemMenu result={result} onScenarioDetails={onScenarioDetails} />}
      dense={true}
      title={getLoadTestResultTitle(result)}
      subtitle={getLoadTestResultDates(result)}
      label={
        <NumberOfRequestsProgress
          requests={result.numberOfRequests}
          failures={result.numberOfFailures}
          requestsTitle={MetricName.NumberOfRequests}
          failuresTitle={MetricName.NumberOfFailures}
        />
      }
      onClick={onSelect}
    />
  );
};
