import type { Page } from '@playwright/test';

export class ScenariosPage {
  constructor(private readonly page: Page) {}

  get search() {
    return this.page.getByPlaceholder('Search by name');
  }

  scenario(id: number, name: string) {
    return this.page.getByText(`#${id} ${name}`, { exact: true });
  }

  get settingsDialog() {
    return this.page.getByRole('dialog', { name: 'Scenario settings', exact: true });
  }

  get numberOfUsers() {
    return this.settingsDialog.getByRole('spinbutton', { name: 'Number of users', exact: true });
  }

  async open(serviceId: number) {
    await this.page.goto(`/services/${serviceId}/scenarios`);
  }

  async openSettings(id: number, name: string) {
    const row = this.page.getByRole('listitem').filter({ has: this.scenario(id, name) });
    await row.locator('button[aria-haspopup="menu"]').click();
    await this.page.getByRole('menuitem', { name: 'Settings', exact: true }).click();
  }

  async saveNumberOfUsers(value: number) {
    await this.numberOfUsers.fill(String(value));
    await this.settingsDialog.getByRole('button', { name: 'Confirm' }).click();
  }
}
