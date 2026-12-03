import * as z from 'zod/mini';

import { IntegrationEnvironmentType, IntegrationSystemType } from '../types/Integrations';

const shortIntegration = z.object({
  id: z.number(),
  name: z.string(),
  systemType: z.enum(IntegrationSystemType),
  environmentType: z.enum(IntegrationEnvironmentType)
});
const integration = z.extend(shortIntegration, { orderIndex: z.number(), urlTemplate: z.string() });
export const getIntegrationResponseSchema = z.object({ integration });
export const getIntegrationsResponseSchema = z.object({ integrations: z.array(integration) });
export const getShortIntegrationsResponseSchema = z.object({ integrations: z.array(shortIntegration) });
export const buildIntegrationURLResponseSchema = z.object({ integrationUrl: z.string() });
