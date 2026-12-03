import { BaseListItem } from '@/shared/ui/list-items/BaseListItem';
import { FC } from 'react';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';
import { Integration } from '@/entities/integration/types/Integrations';
import { IntegrationListItemMenu } from '@/features/integration/ui/menus/IntegrationListItemMenu';
import { IntegrationLabelsView } from '@/entities/integration/ui/labels/IntegrationLabelsView';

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
