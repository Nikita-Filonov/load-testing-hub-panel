import { checkout, compareSettings } from '../../fixtures/demo';
import { expect, test } from '../../fixtures/test';
import { SettingsPage } from '../../pages/settings.page';

test.describe('Settings', () => {
  test('opens general settings through the section entry point', async ({ page }) => {
    const settings = new SettingsPage(page);
    await settings.open(checkout.id);

    await expect(page).toHaveURL(`/services/${checkout.id}/settings/general`);
    await expect(settings.generalHeading(checkout.name)).toBeVisible();
  });

  test('persists an edited comparison threshold after reload', { tag: '@smoke' }, async ({ page }) => {
    const settings = new SettingsPage(page);
    const original = compareSettings.highlightThreshold.compareWithAverage;
    const updated = original + 5;
    await settings.open(checkout.id);
    await settings.openHighlightThreshold();

    await expect(settings.compareWithAverage).toHaveValue(String(original));
    const saved = page.waitForResponse(
      (response) =>
        response.request().method() === 'PATCH' &&
        new URL(response.url()).pathname === `/api/v1/compare-settings/${checkout.id}`
    );
    await settings.saveCompareWithAverage(updated);
    expect((await saved).ok()).toBe(true);

    await page.reload();
    await expect(settings.compareWithAverage).toHaveValue(String(updated));
  });
});
