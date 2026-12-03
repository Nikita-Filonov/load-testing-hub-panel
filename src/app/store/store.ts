import { configureStore } from '@reduxjs/toolkit';
import coreReducer from '@/entities/preferences/model/slice';
import { Driver, REMEMBER_REHYDRATED, rememberEnhancer, rememberReducer } from 'redux-remember';
import { REMEMBERED_KEYS, REMEMBER_OPTIONS, rehydratedReducer } from './persistence';
import servicesReducer from '@/entities/service/model/slice';
import scenariosReducer from '@/entities/scenario/model/slice';
import compareSettingsReducer from '@/entities/comparison/model/compare-settings/compare-settings-slice';

const reducers = {
  rehydrated: rehydratedReducer,
  core: coreReducer,
  services: servicesReducer,
  scenarios: scenariosReducer,
  compareSettings: compareSettingsReducer
};

const getBrowserStorage = (): Storage | null => {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

export const createAppStore = (storage: Driver | null = getBrowserStorage()) => {
  const store = configureStore({
    reducer: rememberReducer(reducers),
    enhancers: (getDefaultEnhancers) =>
      storage
        ? getDefaultEnhancers().concat(rememberEnhancer(storage, REMEMBERED_KEYS, REMEMBER_OPTIONS))
        : getDefaultEnhancers()
  });

  if (!storage) store.dispatch({ type: REMEMBER_REHYDRATED });
  return store;
};

export const store = createAppStore();
