import type { Page } from '@playwright/test';

export class SettingsPage {
  constructor(private readonly page: Page) {}

  generalHeading(service: string) {
    return this.page.getByRole('heading', { name: `General ${service} settings`, exact: true });
  }

  get compareWithAverage() {
    return this.page.getByRole('spinbutton', { name: 'Compare with average', exact: true });
  }

  get save() {
    return this.page.getByRole('button', { name: 'Save settings' });
  }

  async open(serviceId: number) {
    await this.page.goto(`/services/${serviceId}/settings`);
  }

  async openHighlightThreshold() {
    await this.page.getByRole('link', { name: 'Compare highlight threshold', exact: true }).click();
  }

  async saveCompareWithAverage(value: number) {
    await this.compareWithAverage.fill(String(value));
    await this.save.click();
  }
}
