import { Service, ServiceDetails } from '@/entities/service/types/services';
import { getDefaultService, getDefaultServiceDetails } from '@/entities/service/lib/utils';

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
