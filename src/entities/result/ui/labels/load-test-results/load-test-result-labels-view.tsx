import { BaseLabelsView } from '@/shared/ui/labels/base-labels-view';
import { LoadTestResult } from '@/entities/result/types/load-test-results';
import { FC } from 'react';
import { ScenarioTagLabel } from '@/entities/scenario/ui/labels/scenario-tag-label';
import { BaseLabel } from '@/shared/ui/labels/base-label';
import { ResultCompareLabel } from '@/entities/result/ui/labels/result-compare-label';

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
