import { createAppStore } from '@/app/store/store';
import { QueryClientProvider } from '@tanstack/react-query';
import { createAppQueryClient } from '@/app/providers/query-client';
import { ReactElement } from 'react';
import { Provider } from 'react-redux';
import { render } from '@testing-library/react';

export const renderWithStore = (element: ReactElement) => {
  const queryClient = createAppQueryClient();
  const store = createAppStore(null);
  return {
    ...render(
      <QueryClientProvider client={queryClient}>
        <Provider store={store}>{element}</Provider>
      </QueryClientProvider>
    ),
    store,
    queryClient
  };
};
