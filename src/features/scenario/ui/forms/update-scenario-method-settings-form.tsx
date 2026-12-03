import Box from '@mui/material/Box';
import { ScenarioMethodSettings } from '@/entities/scenario/types/scenario-settings';
import { FC } from 'react';
import { ShortMethodSelect } from '@/features/method/ui/selects/short-method-select';
import { ShortMethod } from '@/entities/method/types/methods';
import { MetricsForm } from '@/features/metric/ui/forms/metrics-form';
import { ContentLengthForm } from '@/features/metric/ui/forms/content-length-form';

type UpdateScenarioMethodSettingsFormProps = {
  methods: ShortMethod[];
  settings: ScenarioMethodSettings;
  setSettings: (settings: ScenarioMethodSettings) => void;
};

export const UpdateScenarioMethodSettingsForm: FC<UpdateScenarioMethodSettingsFormProps> = (props) => {
  const { methods, settings, setSettings } = props;

  const onMethod = (selectedMethod: string) => {
    const method = methods.find((method) => method.method === selectedMethod);
    if (method) {
      setSettings({ ...settings, ...method });
    }
  };

  return (
    <Box>
      <ShortMethodSelect method={settings.method} methods={methods} onSelectMethod={onMethod} />
      <MetricsForm data={settings} setData={setSettings} />
      <ContentLengthForm data={settings} setData={setSettings} />
    </Box>
  );
};
