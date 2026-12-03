import type { Page } from '@playwright/test';

import { unevenUserHistory } from '../fixtures/history';

export async function installUnevenUserHistory(page: Page) {
  await page.route('**/api/v1/compares/compare-load-test-results-history-number-of-users?**', (route) =>
    route.fulfill({ json: unevenUserHistory })
  );
}
