import Box from '@mui/material/Box';
import { ScenarioResultSettings } from '@/entities/scenario/types/scenario-settings';
import { FC } from 'react';
import { MetricsForm } from '@/features/metric/ui/forms/metrics-form';
import { NumberOfUsersForm } from '@/features/metric/ui/forms/number-of-users-form';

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
