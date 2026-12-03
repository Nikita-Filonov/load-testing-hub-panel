import { BaseLabel } from '@/shared/ui/labels/base-label';
import { Service } from '@/entities/service/types/services';
import { FC } from 'react';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';

type Props = {
  service: Service;
};

export const ServiceNumberOfLoadTestResultsLabel: FC<Props> = ({ service }) => {
  return (
    <BaseLabel
      sx={{ ml: 1 }}
      icon={<FormatListBulletedIcon fontSize={'small'} />}
      color={'success'}
      label={`Results: ${service.numberOfLoadTestResults}`}
    />
  );
};
