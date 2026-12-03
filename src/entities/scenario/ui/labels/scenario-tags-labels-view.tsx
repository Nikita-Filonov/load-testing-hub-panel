import { FC } from 'react';
import { ScenarioTag } from '@/entities/scenario/types/scenarios';
import { BaseLabelsView } from '@/shared/ui/labels/base-labels-view';
import { ScenarioTagLabel } from './scenario-tag-label';

type Props = {
  tags: ScenarioTag[];
};

export const ScenarioTagsLabelsView: FC<Props> = ({ tags }) => {
  return (
    <BaseLabelsView>
      {tags.map((tag, index) => (
        <ScenarioTagLabel key={index} tag={tag} />
      ))}
    </BaseLabelsView>
  );
};
