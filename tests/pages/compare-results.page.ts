import type { Page } from '@playwright/test';

type Comparison = 'results' | 'averages' | 'scenario';

export class CompareResultsPage {
  constructor(private readonly page: Page) {}

  heading(comparison: Exclude<Comparison, 'scenario'>) {
    const name = comparison === 'results' ? 'Comparison charts' : `Comparison with ${comparison}`;
    return this.page.getByRole('heading', { name, exact: true });
  }

  scenarioHeading(name: string) {
    return this.page.getByRole('heading', { name: `Comparison with scenario ${name}`, exact: true });
  }

  async open(serviceId: number, resultId: number, comparison: Comparison) {
    await this.page.goto(`/services/${serviceId}/results/${resultId}/compare-result-with-${comparison}`);
  }

  get emptyComparison() {
    return this.page.getByText('There are no results to compare here', { exact: true });
  }

  async setRunSelected(resultId: number, selected: boolean) {
    await this.page.getByRole('button', { name: 'Select results to compare', exact: true }).click();
    const dialog = this.page.getByRole('dialog', { name: 'Select load test results' });
    const row = dialog.getByRole('listitem').filter({ hasText: new RegExp(`^#${resultId} Load tests for`) });
    await row.getByRole('checkbox').setChecked(selected);
    await dialog.getByRole('button', { name: 'Cancel' }).click();
    await dialog.waitFor({ state: 'hidden' });
  }

  async expandCharts() {
    const widget = this.page
      .locator('.MuiPaper-root')
      .filter({ has: this.heading('results') })
      .last();
    await widget.getByRole('button').last().click();
    const chart = widget
      .locator('.MuiPaper-root')
      .filter({ has: this.page.getByRole('heading', { name: 'Number of users', exact: true }) })
      .last();
    return {
      rangeStart: chart.getByRole('slider').first(),
      rangeEnd: chart.getByRole('slider').last(),
      sampleCounts: () =>
        chart.locator('path.MuiLineChart-line').evaluateAll((lines) =>
          // Each move, line or curve command ends at a plotted sample.
          lines.map((line) => line.getAttribute('d')?.match(/[MLC]/g)?.length ?? 0)
        )
    };
  }
}
