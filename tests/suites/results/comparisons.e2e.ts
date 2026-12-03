import { baseline, checkout, currentRun, previousRun } from '../../fixtures/demo';
import { expect, test } from '../../fixtures/test';
import { installUnevenUserHistory } from '../../mocks/comparisons';
import { BreadcrumbPanel } from '../../pages/breadcrumb.panel';
import { CompareResultsPage } from '../../pages/compare-results.page';

for (const comparison of ['results', 'averages'] as const) {
  test(`opens the comparison with ${comparison} on a direct link`, { tag: '@smoke' }, async ({ page }) => {
    const comparisonPage = new CompareResultsPage(page);
    await comparisonPage.open(checkout.id, currentRun.id, comparison);
    await expect(comparisonPage.heading(comparison)).toBeVisible();
  });
}

test('opens the comparison with the run scenario on a direct link', { tag: '@smoke' }, async ({ page }) => {
  const comparison = new CompareResultsPage(page);
  await comparison.open(checkout.id, currentRun.id, 'scenario');
  await expect(comparison.scenarioHeading(baseline.name)).toBeVisible();
});

test('links back to the same run through the comparison breadcrumb', async ({ page }) => {
  const comparison = new CompareResultsPage(page);
  const breadcrumb = new BreadcrumbPanel(page);
  const resultsPath = `/services/${checkout.id}/results`;
  await comparison.open(checkout.id, currentRun.id, 'results');

  await expect(breadcrumb.currentPage).toHaveText('Compare with results');
  await breadcrumb.showPath();
  await expect(breadcrumb.link('Services')).toHaveAttribute('href', '/services');
  await expect(breadcrumb.link('Results')).toHaveAttribute('href', resultsPath);
  await breadcrumb.link('Result details').click();

  await expect(page).toHaveURL(`${resultsPath}/${currentRun.id}`);
  await expect(breadcrumb.currentPage).toHaveText('Result details');
});

test('removes and reselects the previous run for comparison', { tag: '@smoke' }, async ({ page }) => {
  const comparison = new CompareResultsPage(page);
  await comparison.open(checkout.id, currentRun.id, 'results');
  await expect(comparison.heading('results')).toBeVisible();

  await comparison.setRunSelected(previousRun.id, false);
  await expect(comparison.emptyComparison).toBeVisible();
  await expect(comparison.heading('results')).toBeHidden();

  await comparison.setRunSelected(previousRun.id, true);
  await expect(comparison.emptyComparison).toBeHidden();
  await expect(comparison.heading('results')).toBeVisible();
});

test('keeps the longer comparison series visible when sampling intervals differ', async ({ page }) => {
  await installUnevenUserHistory(page);
  const comparison = new CompareResultsPage(page);
  await comparison.open(checkout.id, currentRun.id, 'results');
  const chart = await comparison.expandCharts();

  await expect(chart.rangeEnd).toHaveValue('4');
  await expect.poll(chart.sampleCounts).toEqual([2, 4]);
  await chart.rangeStart.press('ArrowRight');
  await chart.rangeStart.press('ArrowRight');
  await expect(chart.rangeStart).toHaveValue('2');
  await expect.poll(chart.sampleCounts).toEqual([1, 2]);

  await chart.rangeStart.press('Home');
  await expect.poll(chart.sampleCounts).toEqual([2, 4]);
});
