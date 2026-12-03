import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { AppErrorBoundary } from './app-error-boundary';

it('offers a reload if rendering the application fails', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  function BrokenView(): never {
    throw new Error('Render error');
  }
  render(
    <AppErrorBoundary>
      <BrokenView />
    </AppErrorBoundary>
  );
  expect(screen.getByRole('button', { name: 'Reload' })).toBeInTheDocument();
});
