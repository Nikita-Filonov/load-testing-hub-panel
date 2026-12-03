import { expect, test as base } from '@playwright/test';

import { installDemoApi } from '../mocks/api';

export const test = base.extend<{ demoApi: void }>({
  demoApi: [
    async ({ page }, use) => {
      const pageErrors: string[] = [];
      page.on('pageerror', (error) => pageErrors.push(error.message));
      const unexpectedRequests = await installDemoApi(page);

      await use();

      expect(pageErrors, 'Uncaught browser errors').toEqual([]);
      expect(unexpectedRequests, 'Unexpected API requests').toEqual([]);
    },
    { auto: true }
  ]
});

export { expect };
