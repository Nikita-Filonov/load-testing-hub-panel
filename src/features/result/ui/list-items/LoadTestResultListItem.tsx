import { LoadTestResult } from '@/entities/result/types/LoadTestResults';
import { FC } from 'react';
import { BaseListItem } from '@/shared/ui/list-items/BaseListItem';
import Checkbox from '@mui/material/Checkbox';
import { getLoadTestResultDates, getLoadTestResultTitle } from '@/entities/result/lib/Utils';
import { NumberOfRequestsProgress } from '@/entities/result/ui/progress/NumberOfRequestsProgress';
import { LoadTestResultListItemMenu } from '@/features/result/ui/menus/LoadTestsResults/LoadTestResultListItemMenu';
import { MetricName } from '@/entities/metric/types/Base';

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
