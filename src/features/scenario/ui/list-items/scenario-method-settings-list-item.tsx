import { FC } from 'react';
import { BaseListItem } from '@/shared/ui/list-items/base-list-item';
import WebhookIcon from '@mui/icons-material/Webhook';
import { ScenarioMethodSettings } from '@/entities/scenario/types/scenario-settings';
import { ScenarioMethodSettingsListItemMenu } from '@/features/scenario/ui/menus/scenario-method-settings-list-item-menu';
import { getMethodLabel } from '@/entities/method/lib/utils';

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
