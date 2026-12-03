import { queryOptions, useQuery } from '@tanstack/react-query';

import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getService, getServiceDetails, getServices } from './services-api';

export const serviceOptions = (serviceId: number) =>
  queryOptions({
    queryKey: resourceKey(`services/${serviceId}`),
    queryFn: ({ signal }) => getService(serviceId, signal)
  });

export const useServiceQuery = (serviceId: number, options?: QueryControls) =>
  useQuery({ ...serviceOptions(serviceId), ...options });

export const servicesOptions = () =>
  queryOptions({
    queryKey: resourceKey('services'),
    queryFn: ({ signal }) => getServices(signal)
  });

export const useServicesQuery = (options?: QueryControls) => useQuery({ ...servicesOptions(), ...options });

export const serviceDetailsOptions = (serviceId: number) =>
  queryOptions({
    queryKey: resourceKey(`services/details/${serviceId}`),
    queryFn: ({ signal }) => getServiceDetails(serviceId, signal)
  });

export const useServiceDetailsQuery = (serviceId: number, options?: QueryControls) =>
  useQuery({ ...serviceDetailsOptions(serviceId), ...options });
