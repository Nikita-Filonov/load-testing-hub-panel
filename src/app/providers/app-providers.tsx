import type { PropsWithChildren } from 'react';
import { Provider } from 'react-redux';

import { store } from '@/app/store/store';
import { ThemeProvider } from '@/entities/preferences/ui/theme-provider';

import { AppQueryProvider } from './app-query-provider';
import { RehydrationGate } from './rehydration-gate';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <Provider store={store}>
      <RehydrationGate>
        <AppQueryProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </AppQueryProvider>
      </RehydrationGate>
    </Provider>
  );
}
