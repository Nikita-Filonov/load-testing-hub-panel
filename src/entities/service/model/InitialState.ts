import { Service, ServiceDetails } from '@/entities/service/types/Services';
import { getDefaultService, getDefaultServiceDetails } from '@/entities/service/lib/Utils';

export type ServicesInitialState = {
  service: Service;
  services: Service[];
  serviceDetails: ServiceDetails;
};

export const INITIAL_SERVICES: ServicesInitialState = {
  service: getDefaultService(),
  services: [],
  serviceDetails: getDefaultServiceDetails()
};
