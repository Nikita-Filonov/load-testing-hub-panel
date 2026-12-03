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

  get loadError() {
    return this.page.getByRole('alert');
  }

  get emptyState() {
    return this.page.getByText('There is no results', { exact: true });
  }

  async retry() {
    await this.loadError.getByRole('button', { name: 'Retry', exact: true }).click();
  }

  async goToPage(number: number) {
    await this.page.getByRole('button', { name: `Go to page ${number}`, exact: true }).click();
  }

  private async openFilters() {
    await this.page.getByRole('button', { name: 'Filter results', exact: true }).click();
    return this.page.getByRole('dialog', { name: 'Load tests results filters' });
  }

  async resetFilters() {
    const dialog = await this.openFilters();
    await dialog.getByRole('button', { name: 'Reset filters', exact: true }).click();
  }

  async filterByVersion(version: string) {
    const dialog = await this.openFilters();
    await dialog.getByRole('textbox', { name: 'Version' }).fill(version);
    await dialog.getByRole('button', { name: 'Confirm' }).click();
  }
}
