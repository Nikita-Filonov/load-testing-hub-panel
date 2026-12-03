import type { Page } from '@playwright/test';

export class ServicesPage {
  constructor(private readonly page: Page) {}

  get search() {
    return this.page.getByPlaceholder('Search by name');
  }

  service(id: number, name: string) {
    return this.page.getByText(`#${id} ${name}`, { exact: true });
  }

  get editDialog() {
    return this.page.getByRole('dialog', { name: 'Update service' });
  }

  get serviceName() {
    return this.editDialog.getByRole('textbox', { name: 'Name', exact: true });
  }

  async open() {
    await this.page.goto('/');
  }

  async openEdit(name: string) {
    await this.page.getByRole('button', { name: `Actions for ${name}`, exact: true }).click();
    await this.page.getByRole('menuitem', { name: 'Edit', exact: true }).click();
  }

  async saveName(name: string) {
    await this.serviceName.fill(name);
    await this.editDialog.getByRole('button', { name: 'Confirm' }).click();
  }
}
