import Box from '@mui/material/Box';
import { ScenarioResultSettings } from '@/entities/scenario/types/ScenarioSettings';
import { FC } from 'react';
import { MetricsForm } from '@/features/metric/ui/forms/MetricsForm';
import { NumberOfUsersForm } from '@/features/metric/ui/forms/NumberOfUsersForm';

type UpdateScenarioResultSettingsFormProps = {
  settings: ScenarioResultSettings;
  setSettings: (settings: ScenarioResultSettings) => void;
};

export const UpdateScenarioResultSettingsForm: FC<UpdateScenarioResultSettingsFormProps> = (props) => {
  const { settings, setSettings } = props;

  return (
    <Box>
      <MetricsForm data={settings} setData={setSettings} />
      <NumberOfUsersForm data={settings} setData={setSettings} />
    </Box>
  );
};
