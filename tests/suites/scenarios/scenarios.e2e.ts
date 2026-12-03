import { baseline, cart, checkout, regression, scenarioTargets } from '../../fixtures/demo';
import { expect, test } from '../../fixtures/test';
import { ScenariosPage } from '../../pages/scenarios.page';

test('finds a scenario and saves its aggregate target', { tag: '@smoke' }, async ({ page }) => {
  const scenarios = new ScenariosPage(page);
  const updatedUsers = scenarioTargets.resultSettings.numberOfUsers + 25;
  await scenarios.open(checkout.id);
  await expect(scenarios.scenario(regression.id, regression.name)).toBeVisible();

  await scenarios.search.fill('baseline');
  await expect(scenarios.scenario(regression.id, regression.name)).toBeHidden();
  await scenarios.openSettings(baseline.id, baseline.name);
  await expect(scenarios.numberOfUsers).toHaveValue(String(scenarioTargets.resultSettings.numberOfUsers));
  await scenarios.saveNumberOfUsers(updatedUsers);
  await expect(scenarios.settingsDialog).toBeHidden();

  await page.reload();
  await scenarios.openSettings(baseline.id, baseline.name);
  await expect(scenarios.numberOfUsers).toHaveValue(String(updatedUsers));
  await expect(scenarios.settingsDialog.getByText(cart.method, { exact: true })).toBeVisible();
});
