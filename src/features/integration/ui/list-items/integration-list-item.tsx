import { BaseListItem } from '@/shared/ui/list-items/base-list-item';
import { FC } from 'react';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';
import { Integration } from '@/entities/integration/types/integrations';
import { IntegrationListItemMenu } from '@/features/integration/ui/menus/integration-list-item-menu';
import { IntegrationLabelsView } from '@/entities/integration/ui/labels/integration-labels-view';

type IntegrationListItemProps = {
  integration: Integration;
  onUpdateIntegration: (integration: Integration) => void;
  onIntegrationDetails: (integration: Integration) => void;
};

export const IntegrationListItem: FC<IntegrationListItemProps> = (props) => {
  const { integration, onUpdateIntegration, onIntegrationDetails } = props;

  const onDetails = () => onIntegrationDetails(integration);

  return (
    <BaseListItem
      menu={
        <IntegrationListItemMenu
          integration={integration}
          onUpdateIntegration={onUpdateIntegration}
          onIntegrationDetails={onIntegrationDetails}
        />
      }
      icon={<HubOutlinedIcon fontSize={'small'} />}
      title={integration.name}
      subtitle={`Order index: ${integration.orderIndex}`}
      label={<IntegrationLabelsView integration={integration} />}
      onClick={onDetails}
    />
  );
};
