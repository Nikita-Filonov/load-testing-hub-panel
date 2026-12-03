import { ThemeModeRadioButtons } from '@/entities/preferences/ui/theme-mode-radio-buttons';
import { useTheme } from '@/entities/preferences/ui/theme-provider';

export const ThemeModeSettingsView = () => {
  const { mode, setThemeMode } = useTheme();

  return <ThemeModeRadioButtons sx={{ mt: 0 }} mode={mode} onSelectThemeMode={setThemeMode} />;
};
