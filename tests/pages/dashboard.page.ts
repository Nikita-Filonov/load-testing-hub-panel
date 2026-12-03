import type { Page } from '@playwright/test';

export class DashboardPage {
  constructor(private readonly page: Page) {}

  get distribution() {
    return this.page.getByText('Total distribution', { exact: true });
  }

  comparisonWithScenario(name: string) {
    return this.page.getByText(`Compare average values with scenario ${name}`, { exact: false });
  }

  async open(serviceId: number, scenarioId?: number) {
    const search = scenarioId === undefined ? '' : `?scenarioId=${scenarioId}`;
    await this.page.goto(`/services/${serviceId}/dashboard${search}`);
  }
}
