import { AppRoutes } from '@/shared/lib/navigation/Routing';
import SpaceDashboardOutlinedIcon from '@mui/icons-material/SpaceDashboardOutlined';
import WebhookIcon from '@mui/icons-material/Webhook';
import HandymanOutlinedIcon from '@mui/icons-material/HandymanOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import { useServicesNavigation } from '@/entities/service/lib/Hooks';
import { formatRouteTemplate } from '@/shared/lib/navigation/Utils';
import { NavigationDrawer } from '@/shared/ui/navigation/NavigationDrawer';
import { DrawerListItem } from '@/shared/ui/list-items/DrawerListItem';
import { ServicesNavbar } from './ServicesNavbar';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';

const ITEMS = [
  { title: 'Dashboard', icon: <SpaceDashboardOutlinedIcon />, route: AppRoutes.ServiceDashboard },
  { title: 'Results', icon: <FormatListBulletedIcon />, route: AppRoutes.ServiceResults },
  { title: 'Methods', icon: <WebhookIcon />, route: AppRoutes.ServiceMethods },
  { title: 'Scenarios', icon: <HandymanOutlinedIcon />, route: AppRoutes.ServiceScenarios },
  { title: 'Integrations', icon: <HubOutlinedIcon />, route: AppRoutes.ServiceIntegrations },
  { title: 'Settings', icon: <SettingsOutlinedIcon />, route: AppRoutes.ServiceSettings }
];

export const ServicesDrawer = () => {
  const { serviceId } = useServicesNavigation();

  return (
    <NavigationDrawer navbar={<ServicesNavbar />}>
      {ITEMS.map((item, index) => (
        <DrawerListItem
          key={index}
          title={item.title}
          to={formatRouteTemplate(item.route, { serviceId })}
          icon={item.icon}
        />
      ))}
    </NavigationDrawer>
  );
};
