import { Service } from '@/entities/service/types/Services';
import { FC } from 'react';
import { BaseListItem } from '@/shared/ui/list-items/BaseListItem';
import CodeIcon from '@mui/icons-material/Code';
import { ServiceListItemMenu } from '@/features/service/ui/menus/ServiceListItemMenu';
import { ServiceListItemLabelsView } from '@/entities/service/ui/labels/ServiceListItemLabelsView';
import { getServiceTitle } from '@/entities/service/lib/Utils';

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
