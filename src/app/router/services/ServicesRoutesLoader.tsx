import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Outlet, useParams, useSearchParams } from 'react-router-dom';

import type { ReduxState } from '@/entities/preferences/model/ReduxState';
import { useScenarioQuery } from '@/entities/scenario';
import { clearScenariosState, setScenario } from '@/entities/scenario/model/Slice';
import { useServiceQuery } from '@/entities/service';
import { setService } from '@/entities/service/model/Slice';
import { RequestError } from '@/shared/api/http';
import { AppRoutes } from '@/shared/lib/navigation/Routing';
import { QueryContent } from '@/shared/ui/views/QueryContent';
import { SuspenseBackdropView } from '@/shared/ui/views/SuspenseBackdropView';

export function ServicesRoutesLoader() {
  const dispatch = useDispatch();
  const serviceId = Number(useParams().serviceId);
  const [params, setParams] = useSearchParams();
  const scenarioId = Number(params.get('scenarioId'));
  const selected = useSelector((state: ReduxState) => state.services.service);
  const service = useServiceQuery(serviceId, { enabled: Boolean(serviceId) });
  const scenario = useScenarioQuery(scenarioId, { enabled: Boolean(scenarioId) });

  useEffect(() => {
    if (!service.data) return;
    if (selected.id !== serviceId) dispatch(clearScenariosState());
    dispatch(setService(service.data.service));
  }, [dispatch, service.data, selected.id, serviceId]);

  const scenarioMissing = scenario.error instanceof RequestError && scenario.error.status === 404;

  useEffect(() => {
    if (!scenarioId || selected.id !== serviceId) return;
    if (scenarioMissing) dispatch(clearScenariosState());
    else if (scenario.data) dispatch(setScenario(scenario.data.scenario));
    else return;
    const next = new URLSearchParams(params);
    next.delete('scenarioId');
    setParams(next, { replace: true });
  }, [dispatch, params, scenario.data, scenarioId, scenarioMissing, selected.id, serviceId, setParams]);

  if (!serviceId || (service.isError && !service.data)) return <Navigate to={AppRoutes.Services} replace />;
  if (scenarioId && scenario.isError && !scenarioMissing && !scenario.data) {
    return (
      <QueryContent query={scenario} label="the linked scenario">
        {() => null}
      </QueryContent>
    );
  }
  if (service.isPending || selected.id !== serviceId || scenarioId) {
    return <SuspenseBackdropView />;
  }
  return <Outlet />;
}
