import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { FC, MouseEvent } from 'react';
import { BaseLabel } from '@/shared/ui/labels/base-label';
import HandymanOutlinedIcon from '@mui/icons-material/HandymanOutlined';

type Props = {
  onSelectScenario: (event: MouseEvent<HTMLDivElement>) => void;
};

const ScenarioSelectionLabel: FC<Props> = ({ onSelectScenario }) => {
  const scenario = useSelectedScenario();

  return (
    <BaseLabel
      sx={{ mr: 1.5 }}
      icon={<HandymanOutlinedIcon />}
      color={scenario.id ? 'success' : 'warning'}
      label={scenario.id ? scenario.name : 'Scenario not selected'}
      onClick={onSelectScenario}
    />
  );
};

export default ScenarioSelectionLabel;
