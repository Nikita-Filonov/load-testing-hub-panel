import { cart, checkout, shipping } from '../../fixtures/demo';
import { expect, test } from '../../fixtures/test';
import { MethodsPage } from '../../pages/methods.page';

test.describe('Methods', () => {
  test('opens method details from a shared link', async ({ page }) => {
    const methods = new MethodsPage(page);
    await methods.openDetails(checkout.id, cart.method, cart.protocol);
    await expect(methods.detailsHeading).toBeVisible();
  });

  test('searches for a method and opens its analytics with the right protocol', { tag: '@smoke' }, async ({ page }) => {
    const methods = new MethodsPage(page);
    await methods.open(checkout.id);
    await expect(methods.method(shipping.method)).toBeVisible();

    await methods.search.fill('CART');
    await expect(methods.method(shipping.method)).toBeHidden();
    await methods.method(cart.method).click();

    await expect(page).toHaveURL(
      (url) =>
        url.pathname === `/services/${checkout.id}/methods/details` &&
        url.searchParams.get('method') === cart.method &&
        url.searchParams.get('protocol') === cart.protocol
    );
    await expect(methods.detailsHeading).toBeVisible();
  });
});
