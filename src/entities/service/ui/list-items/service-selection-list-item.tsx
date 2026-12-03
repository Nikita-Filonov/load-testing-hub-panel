import { FC } from 'react';
import { BaseListItem } from '@/shared/ui/list-items/base-list-item';
import { Service } from '@/entities/service/types/services';
import CodeIcon from '@mui/icons-material/Code';
import { ServiceListItemLabelsView } from '@/entities/service/ui/labels/service-list-item-labels-view';
import { getServiceTitle } from '@/entities/service/lib/utils';

type Props = {
  selected: boolean;
  service: Service;
  onSelectService: (service: Service) => void;
};

export const ServiceSelectionListItem: FC<Props> = (props) => {
  const { selected, service, onSelectService } = props;

  const onSelect = () => onSelectService(service);

  return (
    <BaseListItem
      dense
      icon={<CodeIcon fontSize={'small'} />}
      label={<ServiceListItemLabelsView service={service} />}
      title={getServiceTitle(service)}
      subtitle={service.url}
      selected={selected}
      onClick={onSelect}
    />
  );
};
