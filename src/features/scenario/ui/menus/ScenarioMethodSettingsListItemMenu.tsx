import { FC, useState } from 'react';
import { BaseMenu } from '@/shared/ui/menus/BaseMenu';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { EditMenuItem } from '@/shared/ui/menu-items/EditMenuItem';
import { DeleteMenuItem } from '@/shared/ui/menu-items/DeleteMenuItem';

type ScenarioMethodSettingsListItemMenuProps = {
  onDeleteSettings: () => void;
  onUpdateSettings: () => void;
};

export const ScenarioMethodSettingsListItemMenu: FC<ScenarioMethodSettingsListItemMenuProps> = (props) => {
  const { onUpdateSettings, onDeleteSettings } = props;
  const [menu, setMenu] = useState<null | HTMLElement>(null);

  const onClose = () => setMenu(null);

  const onEdit = () => {
    onClose();
    onUpdateSettings();
  };

  const onDelete = () => {
    onClose();
    onDeleteSettings();
  };

  return (
    <BaseMenu menu={menu} setMenu={setMenu} icon={<MoreVertIcon />}>
      <EditMenuItem onEdit={onEdit} />
      <DeleteMenuItem onDelete={onDelete} />
    </BaseMenu>
  );
};
