import type core from './slice';
import type services from '@/entities/service/model/slice';
import type scenarios from '@/entities/scenario/model/slice';
import type compareSettings from '@/entities/comparison/model/compare-settings/compare-settings-slice';

export type ReduxState = {
  rehydrated: boolean;
  core: ReturnType<typeof core>;
  services: ReturnType<typeof services>;
  scenarios: ReturnType<typeof scenarios>;
  compareSettings: ReturnType<typeof compareSettings>;
};
