import type { Page } from '@playwright/test';

export class IntegrationsPage {
  constructor(private readonly page: Page) {}

  get search() {
    return this.page.getByPlaceholder('Search by name');
  }

  get details() {
    return this.page.getByRole('dialog', { name: 'Integration details' });
  }

  urlTemplate(value: string) {
    return this.details.getByText(`URL template: ${value}`, { exact: true });
  }

  integration(name: string) {
    return this.page.getByText(name, { exact: true });
  }

  async open(serviceId: number) {
    await this.page.goto(`/services/${serviceId}/integrations`);
  }
}
