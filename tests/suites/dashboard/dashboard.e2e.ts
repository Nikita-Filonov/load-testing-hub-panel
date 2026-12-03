import { baseline, checkout } from '../../fixtures/demo';
import { expect, test } from '../../fixtures/test';
import { DashboardPage } from '../../pages/dashboard.page';

test.describe('Dashboard', () => {
  test('renders the distribution on a direct link', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.open(checkout.id);
    await expect(dashboard.distribution).toBeVisible();
  });

  test('restores the scenario in a shared link after reload', { tag: '@smoke' }, async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.open(checkout.id, baseline.id);

    await expect(page).toHaveURL(`/services/${checkout.id}/dashboard`);
    await expect(dashboard.comparisonWithScenario(baseline.name)).toBeVisible();

    await page.reload();
    await expect(dashboard.comparisonWithScenario(baseline.name)).toBeVisible();
  });
});
