import type { ReactNode } from 'react';
import { NavigationNavbar } from '@/shared/ui/navigation/navigation-navbar';
import { MainNavbarActions } from './main-navbar-actions';

export const MainNavbar = ({ breadcrumbs }: { breadcrumbs: ReactNode }) => {
  return <NavigationNavbar breadcrumbs={breadcrumbs} actions={<MainNavbarActions />} />;
};
