import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';

import {
  createScenario,
  deleteScenario as deleteScenarioRequest,
  updateScenario as updateScenarioRequest
} from '@/entities/scenario/api/scenarios-api';
import { deleteScenario, updateScenario } from '@/entities/scenario/model/Slice';
import { CreateScenarioRequest, UpdateScenarioRequest } from '@/entities/scenario/types/Scenarios';
import { invalidateResources } from '@/shared/api/query';

export function useCreateScenario() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (request: CreateScenarioRequest) => createScenario(request),
    onSuccess: () => invalidateResources(client, 'scenarios', 'services')
  });
}

export function useUpdateScenario() {
  const client = useQueryClient();
  const dispatch = useDispatch();
  return useMutation({
    mutationFn: ({ scenarioId, request }: { scenarioId: number; request: UpdateScenarioRequest }) =>
      updateScenarioRequest(scenarioId, request),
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
    mutationFn: (scenarioId: number) => deleteScenarioRequest(scenarioId),
    onSuccess: async (_data, scenarioId) => {
      dispatch(deleteScenario({ scenarioId }));
      await invalidateResources(client, 'scenarios', 'services');
    }
  });
}
