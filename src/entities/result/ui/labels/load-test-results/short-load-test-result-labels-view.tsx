import { BaseLabelsView } from '@/shared/ui/labels/base-labels-view';
import { ShortLoadTestResult } from '@/entities/result/types/load-test-results';
import { FC } from 'react';
import { ScenarioTagLabel } from '@/entities/scenario/ui/labels/scenario-tag-label';
import { BaseLabel } from '@/shared/ui/labels/base-label';

type ShortLoadTestResultLabelsViewProps = {
  result: ShortLoadTestResult;
};

export const ShortLoadTestResultLabelsView: FC<ShortLoadTestResultLabelsViewProps> = ({ result }) => {
  return (
    <BaseLabelsView listItemSx={(index) => ({ ml: index === 0 ? 0 : 0.5 })} containerSx={{ ml: 0 }}>
      {Boolean(result.triggerCIProjectVersion) && (
        <BaseLabel label={`Service: ${result.triggerCIProjectVersion}`} color={'info'} />
      )}
      <BaseLabel label={`Scenario: ${result.scenario.version}`} color={'info'} />
      {result.scenario.tags.map((tag, index) => (
        <ScenarioTagLabel key={index} tag={tag} />
      ))}
    </BaseLabelsView>
  );
};
