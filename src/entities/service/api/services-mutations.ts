import { useMutation, useQueryClient } from '@tanstack/react-query';
import { invalidateResources } from '@/shared/api/http/resource';
import { servicesApi } from './services-api';
import { CreateServiceRequest, UpdateServiceRequest } from '@/entities/service/types/Services';
import { useDispatch } from 'react-redux';
import { updateService, deleteService } from '@/entities/service/model/Slice';

export function useCreateService() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (request: CreateServiceRequest) => servicesApi.createService(request),
    onSuccess: () => invalidateResources(client, 'services')
  });
}

export function useUpdateService() {
  const client = useQueryClient();
  const dispatch = useDispatch();
  return useMutation({
    mutationFn: ({ serviceId, request }: { serviceId: number; request: UpdateServiceRequest }) =>
      servicesApi.updateService(serviceId, request),
    onSuccess: async (data) => {
      dispatch(updateService(data.details));
      await invalidateResources(client, 'services');
    }
  });
}

export function useDeleteService() {
  const client = useQueryClient();
  const dispatch = useDispatch();
  return useMutation({
    mutationFn: (serviceId: number) => servicesApi.deleteService(serviceId),
    onSuccess: async (_data, serviceId) => {
      dispatch(deleteService({ serviceId }));
      await invalidateResources(client, 'services');
    }
  });
}
