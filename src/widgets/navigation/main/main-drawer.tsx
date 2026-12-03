import type { ReactNode } from 'react';
import { NavigationDrawer } from '@/shared/ui/navigation/navigation-drawer';
import { MainNavbar } from './main-navbar';

export const MainDrawer = ({ breadcrumbs }: { breadcrumbs: ReactNode }) => {
  return <NavigationDrawer navbar={<MainNavbar breadcrumbs={breadcrumbs} />} />;
};
