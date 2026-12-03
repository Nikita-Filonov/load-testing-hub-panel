import { FC, Fragment, useState } from 'react';
import { BaseMenu } from '@/shared/ui/menus/BaseMenu';
import { BaseMenuItem } from '@/shared/ui/menus/BaseMenuItem';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import { Scenario } from '@/entities/scenario/types/Scenarios';
import { ViewDetailsMenuItem } from '@/shared/ui/menu-items/ViewDetailsMenuItem';
import { EditMenuItem } from '@/shared/ui/menu-items/EditMenuItem';
import { CopyIDMenuItem } from '@/shared/ui/menu-items/CopyIDMenuItem';
import { DeleteMenuItem } from '@/shared/ui/menu-items/DeleteMenuItem';
import { DeleteScenarioModal } from '@/features/scenario/ui/modals/DeleteScenarioModal';

type ScenarioListItemMenuProps = {
  scenario: Scenario;
  onUpdateScenario: (scenario: Scenario) => void;
  onScenarioDetails: (scenario: Scenario) => void;
  onScenarioSettings: (scenario: Scenario) => void;
};

export const ScenarioListItemMenu: FC<ScenarioListItemMenuProps> = (props) => {
  const { scenario, onUpdateScenario, onScenarioDetails, onScenarioSettings } = props;
  const [menu, setMenu] = useState<null | HTMLElement>(null);
  const [deleteScenarioModal, setDeleteScenarioModal] = useState(false);

  const onClose = () => setMenu(null);

  const onDetails = () => {
    onClose();
    onScenarioDetails(scenario);
  };

  const onEdit = () => {
    onClose();
    onUpdateScenario(scenario);
  };

  const onDelete = () => {
    onClose();
    setDeleteScenarioModal(true);
  };

  const onSettings = () => {
    onClose();
    onScenarioSettings(scenario);
  };

  const onCopy = async () => {
    onClose();
    await navigator.clipboard.writeText(`${scenario.id}`);
  };

  return (
    <Fragment>
      <BaseMenu menu={menu} setMenu={setMenu} icon={<MoreVertIcon />}>
        <ViewDetailsMenuItem onDetails={onDetails} />
        <CopyIDMenuItem onCopy={onCopy} />
        <BaseMenuItem icon={<SettingsOutlinedIcon />} title={'Settings'} onClick={onSettings} />
        <EditMenuItem onEdit={onEdit} />
        <DeleteMenuItem onDelete={onDelete} />
      </BaseMenu>
      <DeleteScenarioModal modal={deleteScenarioModal} setModal={setDeleteScenarioModal} scenarioId={scenario.id} />
    </Fragment>
  );
};
