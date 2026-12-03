import { useNavigate } from 'react-router-dom';

import type { ProtocolType } from '@/entities/result/types/method-results';
import { useServiceRouteId } from '@/entities/service/lib/use-service-route-id';

import { buildMethodRoute, buildMethodURL } from './utils';

type MethodDetails = {
  method: string;
  protocol: ProtocolType;
};

export function useMethodsNavigation() {
  const navigate = useNavigate();
  const serviceId = useServiceRouteId();

  const getMethodURL = (method: MethodDetails) => buildMethodURL({ ...method, serviceId });
  const getMethodRoute = (method: MethodDetails) => buildMethodRoute({ ...method, serviceId });
  const navigateMethodDetails = (method: MethodDetails) => navigate(getMethodRoute(method));

  return { getMethodURL, getMethodRoute, navigateMethodDetails };
}
