import type { Page } from '@playwright/test';

import type { UpdateCompareSettingsRequest } from '../../src/entities/comparison/types/compare-settings';
import type { UpdateScenarioSettingsRequest } from '../../src/entities/scenario/types/scenario-settings';
import type { UpdateServiceRequest } from '../../src/entities/service/types/services';
import { baseline, checkout, createDemoData } from '../fixtures/demo';

export async function installDemoApi(page: Page) {
  const data = createDemoData();
  const unexpectedRequests: string[] = [];

  await page.route('**/api/v1/**', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname.slice('/api/v1'.length);
    const method = request.method();

    if (method === 'GET' && path === '/load-test-results') {
      const version = url.searchParams.get('triggerCIProjectVersion');
      const list = data[path];
      if (version) {
        const items = list.items.filter((item) => item.triggerCIProjectVersion === version);
        await route.fulfill({ json: { ...list, items, total: items.length } });
      } else {
        await route.fulfill({ json: list });
      }
      return;
    }

    if (method === 'GET' && Object.hasOwn(data, path)) {
      await route.fulfill({ json: data[path as keyof typeof data] });
      return;
    }

    if (method === 'PATCH' && path === `/services/${checkout.id}`) {
      const update: UpdateServiceRequest = request.postDataJSON();
      const details = { ...data['/services/details/3'].details, ...update };
      data['/services/details/3'].details = details;
      Object.assign(data['/services/3'].service, update);
      data['/services'].services = data['/services'].services.map((item) =>
        item.id === checkout.id ? { ...item, ...update } : item
      );
      await route.fulfill({ json: { details } });
      return;
    }

    if (method === 'PATCH' && path === `/scenario-settings/${baseline.id}`) {
      const update: UpdateScenarioSettingsRequest = request.postDataJSON();
      const response = data['/scenario-settings/5'];
      // The API response preserves the scenario identifier alongside the updated settings.
      Object.assign(response.settings, update);
      await route.fulfill({ json: response });
      return;
    }

    if (method === 'PATCH' && path === `/compare-settings/${checkout.id}`) {
      const update: UpdateCompareSettingsRequest = request.postDataJSON();
      const response = data['/compare-settings/3'];
      response.settings = { ...response.settings, ...update };
      await route.fulfill({ json: response });
      return;
    }

    unexpectedRequests.push(`${method} ${url.pathname}${url.search}`);
    await route.fulfill({ status: 404, json: { detail: 'Unhandled test API request' } });
  });

  return unexpectedRequests;
}
