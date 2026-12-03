import type { Page } from '@playwright/test';

export class BreadcrumbPanel {
  constructor(private readonly page: Page) {}

  get trail() {
    return this.page.getByRole('navigation', { name: 'Breadcrumb' });
  }

  get currentPage() {
    return this.trail.locator('[aria-current="page"]');
  }

  link(name: string) {
    return this.trail.getByRole('link', { name, exact: true });
  }

  async showPath() {
    await this.trail.getByRole('button', { name: 'Show path' }).click();
  }
}
