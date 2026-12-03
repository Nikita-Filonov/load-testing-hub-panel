import type { Page } from '@playwright/test';

export class ResultsPage {
  constructor(private readonly page: Page) {}

  get detailsHeading() {
    return this.page.getByRole('heading', { name: 'Load tests result details', exact: true });
  }

  result(id: number) {
    return this.page.getByRole('link', { name: new RegExp(`^#${id} Load tests for`) });
  }

  async open(serviceId: number) {
    await this.page.goto(`/services/${serviceId}/results`);
  }

  async openDetails(serviceId: number, resultId: number) {
    await this.page.goto(`/services/${serviceId}/results/${resultId}`);
  }

  async filterByVersion(version: string) {
    await this.page.getByRole('button', { name: 'Filter results', exact: true }).click();
    const dialog = this.page.getByRole('dialog', { name: 'Load tests results filters' });
    await dialog.getByRole('textbox', { name: 'Version' }).fill(version);
    await dialog.getByRole('button', { name: 'Confirm' }).click();
  }
}
