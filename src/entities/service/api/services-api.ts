import type {
  CreateServiceRequest,
  GetServiceDetailsResponse,
  GetServiceResponse,
  GetServicesResponse,
  UpdateServiceRequest
} from '@/entities/service/types/Services';
import { httpClient } from '@/shared/api/http';

import {
  getServiceDetailsResponseSchema,
  getServiceResponseSchema,
  getServicesResponseSchema
} from './services-schema';

export const getService = (serviceId: number, signal?: AbortSignal): Promise<GetServiceResponse> =>
  httpClient().get(`services/${serviceId}`, { signal }).json<unknown>().then(getServiceResponseSchema.parse);

export const getServices = (signal?: AbortSignal): Promise<GetServicesResponse> =>
  httpClient().get('services', { signal }).json<unknown>().then(getServicesResponseSchema.parse);

export const createService = (request: CreateServiceRequest): Promise<GetServiceDetailsResponse> =>
  httpClient().post('services', { json: request }).json<unknown>().then(getServiceDetailsResponseSchema.parse);

export const updateService = (serviceId: number, request: UpdateServiceRequest): Promise<GetServiceDetailsResponse> =>
  httpClient()
    .patch(`services/${serviceId}`, { json: request })
    .json<unknown>()
    .then(getServiceDetailsResponseSchema.parse);

export const deleteService = (serviceId: number) =>
  httpClient()
    .delete(`services/${serviceId}`)
    .then(() => undefined);

export const getServiceDetails = (serviceId: number, signal?: AbortSignal): Promise<GetServiceDetailsResponse> =>
  httpClient()
    .get(`services/details/${serviceId}`, { signal })
    .json<unknown>()
    .then(getServiceDetailsResponseSchema.parse);
