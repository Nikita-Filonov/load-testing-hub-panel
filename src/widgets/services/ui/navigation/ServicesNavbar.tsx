import { NavigationNavbar } from '@/shared/ui/navigation/NavigationNavbar';
import { ServicesNavbarActions } from './ServicesNavbarActions';

export const ServicesNavbar = () => {
  return <NavigationNavbar actions={<ServicesNavbarActions />} />;
};
