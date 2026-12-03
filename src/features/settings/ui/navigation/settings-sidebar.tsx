import { NavigationSidebar } from '@/shared/ui/navigation/navigation-sidebar';
import { Outlet } from 'react-router-dom';
import { DrawerListItem } from '@/shared/ui/list-items/drawer-list-item';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import CodeIcon from '@mui/icons-material/Code';
import { useServiceRouteId } from '@/entities/service/lib/use-service-route-id';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import { AppRoutes, buildRoute } from '@/shared/routing';

const ITEMS = [
  { title: 'General', icon: <CodeIcon />, route: AppRoutes.ServiceSettingsGeneral },
  { title: 'Compare weights', icon: <CompareArrowsIcon />, route: AppRoutes.ServiceSettingsCompareWeights },
  {
    title: 'Compare highlight threshold',
    icon: <ErrorOutlineIcon />,
    route: AppRoutes.ServiceSettingsCompareHighlightThreshold
  }
];

export const SettingsSidebar = () => {
  const serviceId = useServiceRouteId();

  return (
    <NavigationSidebar content={<Outlet />}>
      {ITEMS.map((item, index) => (
        <DrawerListItem key={index} title={item.title} to={buildRoute(item.route, { serviceId })} icon={item.icon} />
      ))}
    </NavigationSidebar>
  );
};
