import type { Page } from '@playwright/test';

export class MethodsPage {
  constructor(private readonly page: Page) {}

  get search() {
    return this.page.getByPlaceholder('Search by method');
  }

  get detailsHeading() {
    return this.page.getByRole('heading', { name: 'Method details', exact: true });
  }

  method(name: string) {
    return this.page.getByRole('link', { name, exact: true });
  }

  async open(serviceId: number) {
    await this.page.goto(`/services/${serviceId}/methods`);
  }

  async openDetails(serviceId: number, method: string, protocol: string) {
    await this.page.goto(
      `/services/${serviceId}/methods/details?method=${encodeURIComponent(method)}&protocol=${protocol}`
    );
  }
}
