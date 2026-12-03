import { FC } from 'react';
import { ScenarioTag } from '@/entities/scenario/types/Scenarios';
import { BaseLabelsView } from '@/shared/ui/labels/BaseLabelsView';
import { ScenarioTagLabel } from './ScenarioTagLabel';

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
