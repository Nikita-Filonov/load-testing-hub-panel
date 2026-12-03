import { useSelector } from 'react-redux';
import type { ReduxState } from '@/entities/preferences/model/ReduxState';

export function useSelectedService() {
  return useSelector((state: ReduxState) => state.services.service);
}
