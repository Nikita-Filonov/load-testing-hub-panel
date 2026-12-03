import { configureStore } from '@reduxjs/toolkit';
import coreReducer from '@/entities/preferences/model/Slice';
import { Driver, REMEMBER_REHYDRATED, rememberEnhancer, rememberReducer } from 'redux-remember';
import { REMEMBERED_KEYS, REMEMBER_OPTIONS, rehydratedReducer } from './Persistence';
import servicesReducer from '@/entities/service/model/Slice';
import scenariosReducer from '@/entities/scenario/model/Slice';
import compareSettingsReducer from '@/entities/comparison/model/CompareSettings/CompareSettingsSlice';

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
