import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';

import {
  createService,
  deleteService as deleteServiceRequest,
  updateService as updateServiceRequest
} from '@/entities/service/api/services-api';
import { deleteService, updateService } from '@/entities/service/model/Slice';
import { CreateServiceRequest, UpdateServiceRequest } from '@/entities/service/types/Services';
import { invalidateResources } from '@/shared/api/query';

export function useCreateService() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (request: CreateServiceRequest) => createService(request),
    onSuccess: () => invalidateResources(client, 'services')
  });
}

export function useUpdateService() {
  const client = useQueryClient();
  const dispatch = useDispatch();
  return useMutation({
    mutationFn: ({ serviceId, request }: { serviceId: number; request: UpdateServiceRequest }) =>
      updateServiceRequest(serviceId, request),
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
    mutationFn: (serviceId: number) => deleteServiceRequest(serviceId),
    onSuccess: async (_data, serviceId) => {
      dispatch(deleteService({ serviceId }));
      await invalidateResources(client, 'services');
    }
  });
}
