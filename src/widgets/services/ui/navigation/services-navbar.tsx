import type { ReactNode } from 'react';
import { NavigationNavbar } from '@/shared/ui/navigation/navigation-navbar';
import { ServicesNavbarActions } from './services-navbar-actions';

export const ServicesNavbar = ({ breadcrumbs }: { breadcrumbs: ReactNode }) => {
  return <NavigationNavbar breadcrumbs={breadcrumbs} actions={<ServicesNavbarActions />} />;
};
