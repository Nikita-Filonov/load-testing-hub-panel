import { checkout, currentRun, payments } from '../../fixtures/demo';
import { expect, test } from '../../fixtures/test';
import { ResultsPage } from '../../pages/results.page';
import { ServicesPage } from '../../pages/services.page';

test.describe('Services', { tag: '@smoke' }, () => {
  test('finds a service by name and opens its results', async ({ page }) => {
    const services = new ServicesPage(page);
    await services.open();
    await expect(services.service(payments.id, payments.name)).toBeVisible();

    await services.search.fill('CHECKOUT');
    await expect(services.service(payments.id, payments.name)).toBeHidden();
    await services.service(checkout.id, checkout.name).click();

    await expect(page).toHaveURL(`/services/${checkout.id}/results`);
    await expect(new ResultsPage(page).result(currentRun.id)).toBeVisible();
  });

  test('refreshes the service list after saving an edit', async ({ page }) => {
    const services = new ServicesPage(page);
    const updatedName = 'Updated checkout';
    await services.open();
    await expect(page).toHaveURL('/services');

    await services.openEdit(checkout.name);
    await expect(services.serviceName).toHaveValue(checkout.name);
    await services.saveName(updatedName);
    await expect(services.service(checkout.id, updatedName)).toBeVisible();

    await page.reload();
    await expect(services.service(checkout.id, updatedName)).toBeVisible();
  });
});
