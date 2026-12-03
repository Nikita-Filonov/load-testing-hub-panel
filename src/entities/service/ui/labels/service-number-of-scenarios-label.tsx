import { BaseLabel } from '@/shared/ui/labels/base-label';
import HandymanOutlinedIcon from '@mui/icons-material/HandymanOutlined';
import { Service } from '@/entities/service/types/services';
import { FC } from 'react';

type Props = {
  service: Service;
};

export const ServiceNumberOfScenariosLabel: FC<Props> = ({ service }) => {
  return (
    <BaseLabel
      sx={{ ml: 1 }}
      icon={<HandymanOutlinedIcon fontSize={'small'} />}
      color={'secondary'}
      label={`Scenarios: ${service.numberOfScenarios}`}
    />
  );
};
