import { FC } from 'react';
import { BaseListItem } from '@/shared/ui/list-items/BaseListItem';
import WebhookIcon from '@mui/icons-material/Webhook';
import { ScenarioMethodSettings } from '@/entities/scenario/types/ScenarioSettings';
import { ScenarioMethodSettingsListItemMenu } from '@/features/scenario/ui/menus/ScenarioMethodSettingsListItemMenu';
import { getMethodLabel } from '@/entities/method/lib/Utils';

type ScenarioMethodSettingsListItemProps = {
  settings: ScenarioMethodSettings;
  onUpdateSettings: () => void;
  onDeleteSettings: () => void;
};

export const ScenarioMethodSettingsListItem: FC<ScenarioMethodSettingsListItemProps> = (props) => {
  const { settings, onUpdateSettings, onDeleteSettings } = props;

  return (
    <BaseListItem
      icon={<WebhookIcon fontSize={'small'} />}
      menu={
        <ScenarioMethodSettingsListItemMenu onUpdateSettings={onUpdateSettings} onDeleteSettings={onDeleteSettings} />
      }
      title={settings.method === '' ? 'unknown' : getMethodLabel(settings)}
      onClick={onUpdateSettings}
    />
  );
};
