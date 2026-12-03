import { FC } from 'react';
import { BaseListItem } from '@/shared/ui/list-items/base-list-item';
import { Scenario } from '@/entities/scenario/types/scenarios';
import ChecklistIcon from '@mui/icons-material/Checklist';
import { ScenarioListItemMenu } from '@/features/scenario/ui/menus/scenario-list-item-menu';
import { ScenarioTagsLabelsView } from '@/entities/scenario/ui/labels/scenario-tags-labels-view';
import { getScenarioTitle } from '@/entities/scenario/lib/utils';

type ScenarioListItemProps = {
  scenario: Scenario;
  onUpdateScenario: (scenario: Scenario) => void;
  onScenarioDetails: (scenario: Scenario) => void;
  onScenarioSettings: (scenario: Scenario) => void;
};

export const ScenarioListItem: FC<ScenarioListItemProps> = (props) => {
  const { scenario, onUpdateScenario, onScenarioDetails, onScenarioSettings } = props;

  const onDetails = () => onScenarioDetails(scenario);

  return (
    <BaseListItem
      icon={<ChecklistIcon fontSize={'small'} />}
      menu={
        <ScenarioListItemMenu
          scenario={scenario}
          onUpdateScenario={onUpdateScenario}
          onScenarioDetails={onScenarioDetails}
          onScenarioSettings={onScenarioSettings}
        />
      }
      label={<ScenarioTagsLabelsView tags={scenario.tags} />}
      title={getScenarioTitle(scenario)}
      subtitle={scenario.version}
      onClick={onDetails}
    />
  );
};
