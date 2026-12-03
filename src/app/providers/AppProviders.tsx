import type { PropsWithChildren } from 'react';
import { Provider } from 'react-redux';
import { store } from '@/app/store/Store';
import { RehydrationGate } from './RehydrationGate';
import { AppQueryProvider } from './AppQueryProvider';
import { ConfigProvider } from './ConfigProvider';
import { ThemeProvider } from '@/entities/preferences/ui/ThemeProvider';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ConfigProvider>
      <Provider store={store}>
        <RehydrationGate>
          <AppQueryProvider>
            <ThemeProvider>{children}</ThemeProvider>
          </AppQueryProvider>
        </RehydrationGate>
      </Provider>
    </ConfigProvider>
  );
}
