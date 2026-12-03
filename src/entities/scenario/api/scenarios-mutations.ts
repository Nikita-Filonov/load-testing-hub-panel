import { useMutation, useQueryClient } from '@tanstack/react-query';
import { invalidateResources } from '@/shared/api/http/resource';
import { scenariosApi } from './scenarios-api';
import { CreateScenarioRequest, UpdateScenarioRequest } from '@/entities/scenario/types/Scenarios';
import { useDispatch } from 'react-redux';
import { updateScenario, deleteScenario } from '@/entities/scenario/model/Slice';

export function useCreateScenario() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (request: CreateScenarioRequest) => scenariosApi.createScenario(request),
    onSuccess: () => invalidateResources(client, 'scenarios', 'services')
  });
}

export function useUpdateScenario() {
  const client = useQueryClient();
  const dispatch = useDispatch();
  return useMutation({
    mutationFn: ({ scenarioId, request }: { scenarioId: number; request: UpdateScenarioRequest }) =>
      scenariosApi.updateScenario(scenarioId, request),
    onSuccess: async (data) => {
      dispatch(updateScenario(data.details));
      await invalidateResources(client, 'scenarios', 'services');
    }
  });
}

export function useDeleteScenario() {
  const client = useQueryClient();
  const dispatch = useDispatch();
  return useMutation({
    mutationFn: (scenarioId: number) => scenariosApi.deleteScenario(scenarioId),
    onSuccess: async (_data, scenarioId) => {
      dispatch(deleteScenario({ scenarioId }));
      await invalidateResources(client, 'scenarios', 'services');
    }
  });
}
