import { BaseLabelsView } from '@/shared/ui/labels/BaseLabelsView';
import { LoadTestResult } from '@/entities/result/types/LoadTestResults';
import { FC } from 'react';
import { ScenarioTagLabel } from '@/entities/scenario/ui/labels/ScenarioTagLabel';
import { BaseLabel } from '@/shared/ui/labels/BaseLabel';
import { ResultCompareLabel } from '@/entities/result/ui/labels/ResultCompareLabel';

type LoadTestResultLabelsViewProps = {
  result: LoadTestResult;
};

export const LoadTestResultLabelsView: FC<LoadTestResultLabelsViewProps> = ({ result }) => {
  return (
    <BaseLabelsView listItemSx={(index) => ({ ml: index === 0 ? 0 : 0.5 })} containerSx={{ ml: 0 }}>
      {Boolean(result.triggerCIProjectVersion) && (
        <BaseLabel label={`Service: ${result.triggerCIProjectVersion}`} color={'info'} />
      )}
      {result.compare && <ResultCompareLabel compare={result.compare.compareWithAverage} context={'average'} />}
      {result.compare && <ResultCompareLabel compare={result.compare.compareWithPrevious} context={'previous'} />}
      <BaseLabel label={`Scenario: ${result.scenario.version}`} color={'info'} />
      {result.scenario.tags.map((tag, index) => (
        <ScenarioTagLabel key={index} tag={tag} />
      ))}
    </BaseLabelsView>
  );
};
