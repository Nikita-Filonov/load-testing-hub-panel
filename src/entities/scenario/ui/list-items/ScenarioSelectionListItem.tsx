import { FC } from 'react';
import { BaseListItem } from '@/shared/ui/list-items/BaseListItem';
import { Scenario } from '@/entities/scenario/types/Scenarios';
import ChecklistIcon from '@mui/icons-material/Checklist';
import { ScenarioTagsLabelsView } from '@/entities/scenario/ui/labels/ScenarioTagsLabelsView';
import { getScenarioTitle } from '@/entities/scenario/lib/Utils';

type ScenarioSelectionListItemProps = {
  selected: boolean;
  scenario: Scenario;
  onSelectScenario: (scenario: Scenario | null) => void;
};

export const ScenarioSelectionListItem: FC<ScenarioSelectionListItemProps> = (props) => {
  const { selected, scenario, onSelectScenario } = props;

  const onSelect = () => onSelectScenario(selected ? null : scenario);

  return (
    <BaseListItem
      icon={<ChecklistIcon fontSize={'small'} />}
      title={getScenarioTitle(scenario)}
      label={<ScenarioTagsLabelsView tags={scenario.tags} />}
      onClick={onSelect}
      subtitle={scenario.version}
      selected={selected}
    />
  );
};
