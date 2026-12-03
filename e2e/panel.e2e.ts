import { expect, test as base } from '@playwright/test';
import responses from '../src/test/fixtures/api-responses.json' with { type: 'json' };

const test = base.extend({
  page: async ({ page }, runTest) => {
    const data = structuredClone(responses);
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.route('**/api/v1/**', async (route) => {
      const request = route.request();
      const path = new URL(request.url()).pathname.slice('/api/v1'.length);
      if (request.method() === 'PATCH' && path === '/services/3') {
        const { name } = request.postDataJSON();
        data['/services/details/3'].details.name = name;
        data['/services'].services.find((item) => item.id === 3)!.name = name;
        await route.fulfill({ json: data['/services/details/3'] });
      } else if (request.method() === 'GET' && Object.hasOwn(data, path)) {
        await route.fulfill({ json: data[path as keyof typeof data] });
      } else {
        errors.push(request.method() + ' ' + path);
        await route.fulfill({ status: 404, json: {} });
      }
    });
    await runTest(page);
    expect(errors).toEqual([]);
  }
});

const routes = [
  ['/services/3/dashboard', 'Total distribution'],
  ['/services/3/results/64', 'Load tests result details'],
  ['/services/3/methods/details?method=GET%20%2Fcart&protocol=http', 'Method details'],
  ['/services/3/integrations', 'Demo Grafana'],
  ['/services/3/results/64/compare-result-with-results', 'Comparison charts'],
  ['/services/3/results/64/compare-result-with-averages', 'Comparison with averages'],
  ['/services/3/results/64/compare-result-with-scenario', 'Comparison with scenario'],
  ['/services/3/settings/general', 'General Demo - Checkout API settings']
];

for (const [path, text] of routes) {
  test('opens the production deep link ' + path, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByText(text, { exact: false }).first()).toBeVisible();
  });
}

test('refreshes the services list after saving an edit', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/services$/);
  await page.getByRole('button', { name: 'Actions for Demo - Checkout API' }).click();
  await page.getByRole('menuitem', { name: 'Edit' }).click();
  const dialog = page.getByRole('dialog', { name: 'Update service' });
  const name = dialog.getByRole('textbox', { name: 'Name', exact: true });
  await expect(name).toHaveValue('Demo - Checkout API');
  await name.fill('Updated checkout');
  await dialog.getByRole('button', { name: 'Confirm' }).click();
  await expect(page.getByText('#3 Updated checkout')).toBeVisible();
  await page.reload();
  await expect(page.getByText('#3 Updated checkout')).toBeVisible();
});

test('restores the scenario in a shared link after a reload', async ({ page }) => {
  await page.goto('/services/3/dashboard?scenarioId=5');
  await expect(page).toHaveURL(/\/services\/3\/dashboard$/);
  await expect(page.getByText(/Compare average values with scenario Baseline/)).toBeVisible();
  await page.reload();
  await expect(page.getByText(/Compare average values with scenario Baseline/)).toBeVisible();
});

test('keeps the longer comparison series visible when the runs have different sampling intervals', async ({ page }) => {
  const history = (title: string, start: string, samples: [number, number][]) => ({
    title,
    results: samples.map(([seconds, numberOfUsers]) => ({
      datetime: new Date(Date.parse(start) + seconds * 1000).toISOString(),
      metrics: { numberOfUsers }
    }))
  });
  await page.route('**/compares/compare-load-test-results-history-number-of-users?**', (route) =>
    route.fulfill({
      json: {
        compares: [
          history('Short run', '2025-01-01T00:00:00Z', [
            [0, 1],
            [10, 2]
          ]),
          history('Long run', '2025-01-03T00:00:00Z', [
            [0, 4],
            [5, 6],
            [15, 7],
            [20, 8]
          ])
        ]
      }
    })
  );
  await page.goto('/services/3/results/64/compare-result-with-results');
  const widget = page
    .locator('.MuiPaper-root')
    .filter({ has: page.getByRole('heading', { name: 'Comparison charts', exact: true }) })
    .last();
  await widget.getByRole('button').last().click();
  const chart = widget
    .locator('.MuiPaper-root')
    .filter({ has: page.getByRole('heading', { name: 'Number of users', exact: true }) })
    .last();
  const left = chart.getByRole('slider').first();
  const right = chart.getByRole('slider').last();
  // Each move, line or curve command ends at a plotted sample.
  const sampleCounts = () =>
    chart
      .locator('path.MuiLineChart-line')
      .evaluateAll((lines) => lines.map((line) => line.getAttribute('d')?.match(/[MLC]/g)?.length ?? 0));
  await expect(right).toHaveValue('4');
  await expect.poll(sampleCounts).toEqual([2, 4]);
  await left.press('ArrowRight');
  await left.press('ArrowRight');
  await expect(left).toHaveValue('2');
  await expect.poll(sampleCounts).toEqual([1, 2]);
  await left.press('Home');
  await expect.poll(sampleCounts).toEqual([2, 4]);
});

test('shows the comparison breadcrumb trail and links back to the same run', async ({ page }) => {
  await page.goto('/services/3/results/64/compare-result-with-results');
  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
  await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText('Compare with results');
  await breadcrumb.getByRole('button', { name: 'Show path' }).click();
  await expect(breadcrumb.getByRole('link', { name: 'Services', exact: true })).toHaveAttribute('href', '/services');
  await expect(breadcrumb.getByRole('link', { name: 'Results', exact: true })).toHaveAttribute(
    'href',
    '/services/3/results'
  );
  await breadcrumb.getByRole('link', { name: 'Result details', exact: true }).click();
  await expect(page).toHaveURL(/\/services\/3\/results\/64$/);
  await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText('Result details');
});
