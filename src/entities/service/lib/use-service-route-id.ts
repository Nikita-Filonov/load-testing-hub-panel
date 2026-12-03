import { useParams } from 'react-router-dom';

export function useServiceRouteId() {
  const { serviceId } = useParams<'serviceId'>();
  return Number(serviceId);
}
