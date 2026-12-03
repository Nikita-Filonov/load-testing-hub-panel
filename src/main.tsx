import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import { AppErrorBoundary } from '@/app/AppErrorBoundary';
import { bootstrap } from '@/app/bootstrap';
import { AppProviders } from '@/app/providers/AppProviders';
import { AppRouter } from '@/app/router/AppRouter';

async function start() {
  await bootstrap();
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <AppErrorBoundary>
        <AppProviders>
          <BrowserRouter>
            <AppRouter />
          </BrowserRouter>
        </AppProviders>
      </AppErrorBoundary>
    </StrictMode>
  );
}

void start();
