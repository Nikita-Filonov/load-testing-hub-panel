import { useEffect, useMemo } from 'react';
import { To, useSearchParams } from 'react-router-dom';

import { ProtocolType } from '@/entities/result/types/MethodResults';
import { useServicesNavigation } from '@/entities/service/lib/Hooks';
import { getQueryString } from '@/shared/api/http';
import { useAppNavigation } from '@/shared/lib/navigation/Hooks';
import { AppRoutes } from '@/shared/lib/navigation/Routing';
import { formatRouteTemplate } from '@/shared/lib/navigation/Utils';

import { buildMethodURL } from './Utils';

type GetMethodURLParams = {
  method: string;
  protocol: ProtocolType;
};

type GetMethodRouteParams = GetMethodURLParams;

type NavigateMethodDetailsParams = GetMethodURLParams;

export const useMethodsNavigation = () => {
  const { onNavigate } = useAppNavigation();
  const { serviceId } = useServicesNavigation();

  const getMethodURL = (props: GetMethodURLParams) => buildMethodURL({ ...props, serviceId });

  const getMethodRoute = (props: GetMethodRouteParams): To => {
    const route = formatRouteTemplate(AppRoutes.ServiceMethodDetails, { serviceId });
    const query = getQueryString(props);

    return { pathname: route, search: query };
  };

  const navigateMethodDetails = (props: NavigateMethodDetailsParams) => {
    onNavigate(AppRoutes.ServiceMethodDetails, { serviceId, search: getQueryString(props) });
  };

  return { getMethodURL, getMethodRoute, navigateMethodDetails };
};

export const useMethodDetailsNavigation = () => {
  const { onNavigate } = useAppNavigation();
  const { serviceId } = useServicesNavigation();
  const [searchParams] = useSearchParams();

  const method = useMemo(() => searchParams.get('method'), [searchParams]);
  const protocol = useMemo(() => searchParams.get('protocol') as ProtocolType | null, [searchParams]);

  useEffect(() => {
    if (!method || !protocol) {
      onNavigate(AppRoutes.ServiceMethods, { serviceId });
    }
  }, [method, protocol, serviceId, onNavigate]);

  return { method, protocol };
};
