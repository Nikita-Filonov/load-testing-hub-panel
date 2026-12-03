import { checkout, currentRun, previousRun } from '../../fixtures/demo';
import { expect, test } from '../../fixtures/test';
import { installPaginatedResults, resultsListUrl } from '../../mocks/load-test-results';
import { ResultsPage } from '../../pages/results.page';

test.describe('Load test results', () => {
  test('opens run details on a direct link', async ({ page }) => {
    const results = new ResultsPage(page);
    await results.openDetails(checkout.id, currentRun.id);
    await expect(results.detailsHeading).toBeVisible();
  });

  test('filters the run list by version and opens the matching run', { tag: '@smoke' }, async ({ page }) => {
    const results = new ResultsPage(page);
    await results.open(checkout.id);
    await expect(results.result(previousRun.id)).toBeVisible();

    await results.filterByVersion(currentRun.triggerCIProjectVersion);
    await expect(results.result(previousRun.id)).toBeHidden();
    await results.result(currentRun.id).click();

    await expect(page).toHaveURL(`/services/${checkout.id}/results/${currentRun.id}`);
    await expect(results.detailsHeading).toBeVisible();
  });

  test('returns to the first page when applying or resetting filters', { tag: '@smoke' }, async ({ page }) => {
    const olderRuns = Array.from({ length: 21 }, (_, index) => ({ ...previousRun, id: 100 + index }));
    const lastRun = olderRuns[olderRuns.length - 1];
    await installPaginatedResults(page, [currentRun, ...olderRuns]);
    const results = new ResultsPage(page);
    await results.open(checkout.id);

    await results.goToPage(2);
    await expect(results.result(lastRun.id)).toBeVisible();
    await results.filterByVersion(currentRun.triggerCIProjectVersion);
    await expect(results.result(currentRun.id)).toBeVisible();
    await expect(results.result(lastRun.id)).toBeHidden();

    await results.filterByVersion(previousRun.triggerCIProjectVersion);
    await results.goToPage(2);
    await expect(results.result(lastRun.id)).toBeVisible();
    await results.resetFilters();
    await expect(results.result(currentRun.id)).toBeVisible();
  });

  test('shows a load error and recovers after a retry', { tag: '@smoke' }, async ({ page }) => {
    await page.route(
      resultsListUrl,
      (route) => route.fulfill({ status: 503, json: { detail: 'Temporarily unavailable' } }),
      { times: 1 }
    );
    const results = new ResultsPage(page);
    await results.open(checkout.id);

    await expect(results.loadError).toContainText('Could not load test results.');
    await expect(results.emptyState).toBeHidden();
    await results.retry();

    await expect(results.result(currentRun.id)).toBeVisible();
    await expect(results.loadError).toBeHidden();
  });
});
