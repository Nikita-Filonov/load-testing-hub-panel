import Box from '@mui/material/Box';
import { LogoImage } from '@/shared/ui/images/LogoImage';
import { Typography } from '@mui/material';
import { OwnerLink } from '@/shared/ui/links/OwnerLink';
import { BackendRepoLink } from '@/shared/ui/links/BackendRepoLink';
import { FrontedRepoLink } from '@/shared/ui/links/FrontedRepoLink';

export const AppInfoView = () => {
  return (
    <Box>
      <Box sx={{ alignItems: 'center', display: 'flex', flexDirection: 'column' }}>
        <LogoImage width={150} height={150} />
        <Typography variant={'h5'}>Welcome to Load Testing Hub!</Typography>
      </Box>

      <li style={{ marginTop: 40 }}>
        <BackendRepoLink />
      </li>
      <li>
        <FrontedRepoLink />
      </li>

      <Typography sx={{ mt: 4 }}>
        If you have any questions, you can ask <OwnerLink />
      </Typography>
    </Box>
  );
};
