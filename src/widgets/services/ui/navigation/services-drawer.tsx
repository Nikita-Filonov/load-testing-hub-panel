import type { ReactNode } from 'react';
import SpaceDashboardOutlinedIcon from '@mui/icons-material/SpaceDashboardOutlined';
import WebhookIcon from '@mui/icons-material/Webhook';
import HandymanOutlinedIcon from '@mui/icons-material/HandymanOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import { useServiceRouteId } from '@/entities/service/lib/use-service-route-id';
import { AppRoutes, buildRoute } from '@/shared/routing';
import { NavigationDrawer } from '@/shared/ui/navigation/navigation-drawer';
import { DrawerListItem } from '@/shared/ui/list-items/drawer-list-item';
import { ServicesNavbar } from './services-navbar';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';

const ITEMS = [
  { title: 'Dashboard', icon: <SpaceDashboardOutlinedIcon />, route: AppRoutes.ServiceDashboard },
  { title: 'Results', icon: <FormatListBulletedIcon />, route: AppRoutes.ServiceResults },
  { title: 'Methods', icon: <WebhookIcon />, route: AppRoutes.ServiceMethods },
  { title: 'Scenarios', icon: <HandymanOutlinedIcon />, route: AppRoutes.ServiceScenarios },
  { title: 'Integrations', icon: <HubOutlinedIcon />, route: AppRoutes.ServiceIntegrations },
  { title: 'Settings', icon: <SettingsOutlinedIcon />, route: AppRoutes.ServiceSettings }
];

export const ServicesDrawer = ({ breadcrumbs }: { breadcrumbs: ReactNode }) => {
  const serviceId = useServiceRouteId();

  return (
    <NavigationDrawer navbar={<ServicesNavbar breadcrumbs={breadcrumbs} />}>
      {ITEMS.map((item, index) => (
        <DrawerListItem key={index} title={item.title} to={buildRoute(item.route, { serviceId })} icon={item.icon} />
      ))}
    </NavigationDrawer>
  );
};
