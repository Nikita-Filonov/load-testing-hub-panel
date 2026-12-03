import { SettingsManager } from '@/shared/config';

export const bootstrap = (): Promise<void> => SettingsManager.setup();
