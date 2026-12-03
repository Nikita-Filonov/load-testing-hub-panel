import type { Page } from '@playwright/test';

import type { createDemoData } from '../fixtures/demo';

type LoadTestResults = ReturnType<typeof createDemoData>['/load-test-results']['items'];

export const resultsListUrl = /\/api\/v1\/load-test-results(?:\?|$)/;

export async function installPaginatedResults(page: Page, results: LoadTestResults) {
  await page.route(resultsListUrl, async (route) => {
    const { searchParams } = new URL(route.request().url());
    const limit = Number(searchParams.get('limit') ?? 20);
    const offset = Number(searchParams.get('offset') ?? 0);
    const version = searchParams.get('triggerCIProjectVersion')?.toLowerCase();
    const matches = version
      ? results.filter((result) => result.triggerCIProjectVersion?.toLowerCase().includes(version))
      : results;

    await route.fulfill({
      json: { items: matches.slice(offset, offset + limit), total: matches.length, limit, offset }
    });
  });
}
