import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import { AppErrorBoundary } from '@/app/app-error-boundary';
import { bootstrap } from '@/app/bootstrap';
import { AppProviders } from '@/app/providers/app-providers';
import { appRoutes } from '@/app/router/app-routes';

async function start() {
  await bootstrap();

  const router = createBrowserRouter(appRoutes);
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <AppErrorBoundary>
        <AppProviders>
          <RouterProvider router={router} />
        </AppProviders>
      </AppErrorBoundary>
    </StrictMode>
  );
}

void start();
