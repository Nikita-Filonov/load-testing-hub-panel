import { loadSettings } from './loader';
import type { Config } from './schema';
import { buildTimeConfig } from './sources';

export class SettingsManager {
  private static config = buildTimeConfig();

  static async setup(): Promise<void> {
    this.config = await loadSettings();
  }

  static configure(config: Partial<Config> | null): void {
    this.config = { ...buildTimeConfig(), ...config };
  }

  static get appUrl(): string {
    return `${window.location.protocol}//${window.location.host}`;
  }

  static get serverUrl(): string {
    return this.config.serverUrl;
  }

  static get apiVersion(): string {
    return this.config.apiVersion;
  }

  static get apiUrl(): string {
    return `${this.serverUrl}${this.apiVersion}`;
  }

  static get apiDateFormat(): string {
    return this.config.apiDateFormat;
  }

  static get apiTimeFormat(): string {
    return this.config.apiTimeFormat;
  }

  static get durationFormat(): string {
    return this.config.durationFormat;
  }

  static get apiDateTimeFormat(): string {
    return `${this.apiDateFormat} ${this.apiTimeFormat}`;
  }

  static get pickerDateFormat(): string {
    return this.config.pickerDateFormat;
  }

  static get pickerTimeFormat(): string {
    return this.config.pickerTimeFormat;
  }

  static get pickerDateTimeFormat(): string {
    return `${this.pickerDateFormat} ${this.pickerTimeFormat}`;
  }

  static getStaticFileUrl(filePath: string): string {
    return `${this.serverUrl}/static/${filePath}`;
  }
}
