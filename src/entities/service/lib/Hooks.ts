import { useParams } from 'react-router-dom';
import { AppRoutes } from '@/shared/lib/navigation/Routing';
import { useAppNavigation } from '@/shared/lib/navigation/Hooks';

export const useServicesNavigation = () => {
  const { serviceId: unsafeServiceId } = useParams<{ serviceId: string }>();
  const { onNavigate } = useAppNavigation();

  const serviceId = Number(unsafeServiceId);
  const navigateServices = () => onNavigate(AppRoutes.Services);

  return { serviceId, navigateServices };
};
