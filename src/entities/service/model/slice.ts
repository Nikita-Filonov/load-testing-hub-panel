import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Service } from '@/entities/service/types/services';
import { INITIAL_SERVICES } from './initial-state';

export const selection = { service: INITIAL_SERVICES.service };

const slice = createSlice({
  name: 'services',
  initialState: selection,
  reducers: {
    setService: (state, action: PayloadAction<Service>) => {
      state.service = action.payload;
    },
    updateService: (state, action: PayloadAction<Service>) => {
      if (state.service.id === action.payload.id) state.service = action.payload;
    },
    deleteService: (state, action: PayloadAction<{ serviceId: number }>) => {
      if (state.service.id === action.payload.serviceId) return selection;
    },
    clearServicesState: () => selection
  }
});

export const { setService, updateService, deleteService, clearServicesState } = slice.actions;
export default slice.reducer;
