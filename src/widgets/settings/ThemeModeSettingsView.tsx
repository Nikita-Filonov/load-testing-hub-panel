import { ThemeModeRadioButtons } from '@/entities/preferences/ui/ThemeModeRadioButtons';
import { useTheme } from '@/entities/preferences/ui/ThemeProvider';

export const ThemeModeSettingsView = () => {
  const { mode, setThemeMode } = useTheme();

  return <ThemeModeRadioButtons sx={{ mt: 0 }} mode={mode} onSelectThemeMode={setThemeMode} />;
};
