import { resourceQuery, writeResource } from '@/shared/api/http/resource';
import {
  CreateServiceRequest,
  GetServiceDetailsResponse,
  GetServiceResponse,
  GetServicesResponse,
  UpdateServiceRequest
} from '@/entities/service/types/Services';

export const servicesApi = {
  getService(serviceId: number) {
    return resourceQuery<GetServiceResponse>({ url: `/services/${serviceId}` });
  },
  getServices() {
    return resourceQuery<GetServicesResponse>({ url: '/services' });
  },
  createService(request: CreateServiceRequest) {
    return writeResource<GetServiceDetailsResponse>('POST', { url: '/services', body: request });
  },
  updateService(serviceId: number, request: UpdateServiceRequest) {
    return writeResource<GetServiceDetailsResponse>('PATCH', { url: `/services/${serviceId}`, body: request });
  },
  deleteService(serviceId: number) {
    return writeResource<unknown>('DELETE', { url: `/services/${serviceId}` });
  },
  getServiceDetails(serviceId: number) {
    return resourceQuery<GetServiceDetailsResponse>({ url: `/services/details/${serviceId}` });
  }
};
