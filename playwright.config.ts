import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:13101';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts',
  workers: 2,
  use: { baseURL, browserName: 'chromium', trace: 'retain-on-failure' },
  webServer: {
    command: 'node server.js',
    url: baseURL + '/config',
    env: {
      HOST: '127.0.0.1',
      PORT: '13101',
      SERVER_URL: '',
      API_VERSION: '/api/v1',
      DURATION_FORMAT: 'm[m]s[s]',
      API_DATE_FORMAT: 'YYYY-MM-DD',
      API_TIME_FORMAT: 'HH:mm:ss',
      PICKER_DATE_FORMAT: 'dd.MM.yyyy',
      PICKER_TIME_FORMAT: 'HH:mm'
    }
  }
});
