import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { FC, MouseEvent } from 'react';
import { BaseLabel } from '@/shared/ui/labels/base-label';
import CodeIcon from '@mui/icons-material/Code';

type Props = {
  onSelectService: (event: MouseEvent<HTMLDivElement>) => void;
};

const ServiceSelectionLabel: FC<Props> = ({ onSelectService }) => {
  const service = useSelectedService();

  return (
    <BaseLabel sx={{ mr: 1.5 }} icon={<CodeIcon />} color={'success'} label={service.name} onClick={onSelectService} />
  );
};

export default ServiceSelectionLabel;
