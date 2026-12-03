import { NavigationNavbar } from '@/shared/ui/navigation/NavigationNavbar';
import { MainNavbarActions } from './MainNavbarActions';

export const MainNavbar = () => {
  return <NavigationNavbar actions={<MainNavbarActions />} />;
};
