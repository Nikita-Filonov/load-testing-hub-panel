import { SettingsManager } from '@/shared/config/Config';
import { AppRoutes } from '@/shared/lib/navigation/Routing';
import { getQueryString } from '@/shared/api/http/Utils';
import { formatRouteTemplate } from '@/shared/lib/navigation/Utils';
import type { MethodsFilters } from '@/entities/method/types/Methods';
import { getDefaultAnalyticsEndDatetime, getDefaultAnalyticsStartDatetime } from '@/entities/analytics/lib/Utils';
import { ProtocolType } from '@/entities/result/types/MethodResults';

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

export const buildMethodURL = ({ method, protocol, serviceId }: BuildMethodURLParams): string => {
  const route = formatRouteTemplate(AppRoutes.ServiceMethodDetails, { serviceId });
  const query = getQueryString({ method, protocol });

  return `${SettingsManager.appUrl}${route}${query}`;
};

export const getDefaultMethodsFilters = (): MethodsFilters => ({
  method: null,
  protocol: null,
  endDatetime: getDefaultAnalyticsEndDatetime(),
  startDatetime: getDefaultAnalyticsStartDatetime()
});
