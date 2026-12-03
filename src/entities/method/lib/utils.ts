import { createPath } from 'react-router-dom';

import { getDefaultAnalyticsEndDatetime, getDefaultAnalyticsStartDatetime } from '@/entities/analytics/lib/utils';
import type { MethodsFilters } from '@/entities/method/types/methods';
import { ProtocolType } from '@/entities/result/types/method-results';
import { getQueryString } from '@/shared/api/http';
import { SettingsManager } from '@/shared/config';
import { AppRoutes, buildRoute } from '@/shared/routing';

type GetMethodLabelParams = {
  method: string;
  protocol: ProtocolType;
};

type BuildMethodURLParams = {
  method: string;
  protocol: ProtocolType;
  serviceId: number;
};

export const getMethodLabel = ({ method, protocol }: GetMethodLabelParams): string => {
  switch (protocol) {
    case ProtocolType.HTTP:
      return method;
    case ProtocolType.GRPC:
      return method.split('/').at(-1) || method;
    case ProtocolType.KAFKA:
      return method;
    default:
      return method;
  }
};

export function buildMethodRoute({ method, protocol, serviceId }: BuildMethodURLParams) {
  return {
    pathname: buildRoute(AppRoutes.ServiceMethodDetails, { serviceId }),
    search: getQueryString({ method, protocol })
  };
}

export function buildMethodURL(params: BuildMethodURLParams) {
  return `${SettingsManager.appUrl}${createPath(buildMethodRoute(params))}`;
}

export const getDefaultMethodsFilters = (): MethodsFilters => ({
  method: null,
  protocol: null,
  endDatetime: getDefaultAnalyticsEndDatetime(),
  startDatetime: getDefaultAnalyticsStartDatetime()
});
