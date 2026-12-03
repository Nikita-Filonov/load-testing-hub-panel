import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Outlet, useParams, useSearchParams } from 'react-router-dom';
import { servicesApi } from '@/entities/service/api/services-api';
import { scenariosApi } from '@/entities/scenario/api/scenarios-api';
import { setService } from '@/entities/service/model/Slice';
import { clearScenariosState, setScenario } from '@/entities/scenario/model/Slice';
import type { ReduxState } from '@/entities/preferences/model/ReduxState';
import { AppRoutes } from '@/shared/lib/navigation/Routing';
import { SuspenseBackdropView } from '@/shared/ui/views/SuspenseBackdropView';

export function ServicesRoutesLoader() {
  const dispatch = useDispatch();
  const serviceId = Number(useParams().serviceId);
  const [params, setParams] = useSearchParams();
  const scenarioId = Number(params.get('scenarioId'));
  const selected = useSelector((state: ReduxState) => state.services.service);
  const service = useQuery({ ...servicesApi.getService(serviceId), enabled: Boolean(serviceId) });
  const scenario = useQuery({ ...scenariosApi.getScenario(scenarioId), enabled: Boolean(scenarioId) });

  useEffect(() => {
    if (!service.data) return;
    if (selected.id !== serviceId) dispatch(clearScenariosState());
    dispatch(setService(service.data.service));
  }, [dispatch, service.data, selected.id, serviceId]);

  useEffect(() => {
    if (!scenarioId || !scenario.data || selected.id !== serviceId) return;
    dispatch(setScenario(scenario.data.scenario));
    const next = new URLSearchParams(params);
    next.delete('scenarioId');
    setParams(next, { replace: true });
  }, [dispatch, params, scenario.data, scenarioId, selected.id, serviceId, setParams]);

  if (!serviceId || (service.isError && !service.data)) return <Navigate to={AppRoutes.Services} replace />;
  if (service.isPending || selected.id !== serviceId || (scenarioId && !scenario.isError)) {
    return <SuspenseBackdropView />;
  }
  return <Outlet />;
}
