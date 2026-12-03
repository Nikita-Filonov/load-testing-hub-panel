import type { PropsWithChildren } from 'react';
import { Provider } from 'react-redux';

import { store } from '@/app/store/Store';
import { ThemeProvider } from '@/entities/preferences/ui/ThemeProvider';

import { AppQueryProvider } from './AppQueryProvider';
import { RehydrationGate } from './RehydrationGate';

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
