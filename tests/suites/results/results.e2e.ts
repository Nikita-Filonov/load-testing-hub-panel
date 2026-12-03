import { checkout, currentRun, previousRun } from '../../fixtures/demo';
import { expect, test } from '../../fixtures/test';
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
});
