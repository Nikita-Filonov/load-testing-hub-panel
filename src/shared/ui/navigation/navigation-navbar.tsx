import { AppBar, Box } from '@mui/material';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { FC, ReactNode } from 'react';
import { LogoImage } from '@/shared/ui/images/logo-image';

type NavigationNavbarProps = {
  actions?: ReactNode;
  breadcrumbs: ReactNode;
};

export const NavigationNavbar: FC<NavigationNavbarProps> = ({ actions, breadcrumbs }) => {
  return (
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar>
        <LogoImage width={32} height={32} />
        <Typography variant="h6" noWrap component="div" sx={{ ml: 2, mr: 3 }}>
          Load Testing Hub
        </Typography>
        {breadcrumbs}
        <Box sx={{ flexGrow: 1 }} />
        {actions}
      </Toolbar>
    </AppBar>
  );
};
