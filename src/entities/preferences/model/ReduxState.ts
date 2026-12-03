import type core from './Slice';
import type services from '@/entities/service/model/Slice';
import type scenarios from '@/entities/scenario/model/Slice';
import type compareSettings from '@/entities/comparison/model/CompareSettings/CompareSettingsSlice';

export type ReduxState = {
  rehydrated: boolean;
  core: ReturnType<typeof core>;
  services: ReturnType<typeof services>;
  scenarios: ReturnType<typeof scenarios>;
  compareSettings: ReturnType<typeof compareSettings>;
};
