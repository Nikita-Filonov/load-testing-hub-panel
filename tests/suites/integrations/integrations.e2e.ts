import { checkout, grafana, kibana } from '../../fixtures/demo';
import { expect, test } from '../../fixtures/test';
import { IntegrationsPage } from '../../pages/integrations.page';

test.describe('Integrations', () => {
  test('shows configured integrations on a direct link', async ({ page }) => {
    const integrations = new IntegrationsPage(page);
    await integrations.open(checkout.id);
    await expect(integrations.integration(grafana.name)).toBeVisible();
  });

  test('filters configured integrations and opens connection details', { tag: '@smoke' }, async ({ page }) => {
    const integrations = new IntegrationsPage(page);
    await integrations.open(checkout.id);
    await expect(integrations.integration(kibana.name)).toBeVisible();

    await integrations.search.fill('grafana');
    await expect(integrations.integration(kibana.name)).toBeHidden();
    await integrations.integration(grafana.name).click();

    await expect(integrations.urlTemplate(grafana.urlTemplate)).toBeVisible();
  });
});
