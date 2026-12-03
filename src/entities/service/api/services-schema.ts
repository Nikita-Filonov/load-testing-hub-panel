import * as z from 'zod/mini';

export const shortService = z.object({ id: z.number(), url: z.string(), name: z.string() });
const service = z.extend(shortService, { numberOfScenarios: z.number(), numberOfLoadTestResults: z.number() });
export const getServiceResponseSchema = z.object({ service });
export const getServicesResponseSchema = z.object({ services: z.array(service) });
export const getServiceDetailsResponseSchema = z.object({
  details: z.extend(service, { namespace: z.string(), cluster: z.string() })
});
