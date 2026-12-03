import { Service } from '@/entities/service/types/services';
import { FC } from 'react';
import { BaseListItem } from '@/shared/ui/list-items/base-list-item';
import CodeIcon from '@mui/icons-material/Code';
import { ServiceListItemMenu } from '@/features/service/ui/menus/service-list-item-menu';
import { ServiceListItemLabelsView } from '@/entities/service/ui/labels/service-list-item-labels-view';
import { getServiceTitle } from '@/entities/service/lib/utils';

type ServiceListItemProps = {
  service: Service;
  onViewService: (service: Service) => void;
  onUpdateService: (service: Service) => void;
  onServiceDetails: (service: Service) => void;
};

export const ServiceListItem: FC<ServiceListItemProps> = (props) => {
  const { service, onViewService, onUpdateService, onServiceDetails } = props;

  const onView = () => onViewService(service);

  return (
    <BaseListItem
      menu={
        <ServiceListItemMenu service={service} onUpdateService={onUpdateService} onServiceDetails={onServiceDetails} />
      }
      icon={<CodeIcon fontSize={'small'} />}
      label={<ServiceListItemLabelsView service={service} />}
      title={getServiceTitle(service)}
      subtitle={service.url}
      onClick={onView}
    />
  );
};
