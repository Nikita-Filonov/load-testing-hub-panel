import { AppRoutes } from '@/shared/lib/navigation/Routing';
import { formatRouteTemplate } from '@/shared/lib/navigation/Utils';
import { useServicesNavigation } from '@/entities/service/lib/Hooks';

export const useSettingsNavigation = () => {
  const { serviceId } = useServicesNavigation();

  const getSettingsGeneralRoute = () => formatRouteTemplate(AppRoutes.ServiceSettingsGeneral, { serviceId });

  return { getSettingsGeneralRoute };
};
