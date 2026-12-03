import { NavigationDrawer } from '@/shared/ui/navigation/NavigationDrawer';
import { MainNavbar } from './MainNavbar';

export const MainDrawer = () => {
  return <NavigationDrawer navbar={<MainNavbar />} />;
};
