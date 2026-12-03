import { Button } from '@mui/material';
import { AppRoutes } from '@/shared/routing';
import { MainLayout } from '@/shared/ui/layouts/main-layouts';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <MainLayout>
      <Typography sx={{ alignSelf: 'center', mt: 10 }} variant={'h5'}>
        Page not found
      </Typography>
      <Button variant={'outlined'} sx={{ mt: 4, alignSelf: 'center' }} component={Link} to={AppRoutes.Services}>
        Go to home page
      </Button>
    </MainLayout>
  );
};
