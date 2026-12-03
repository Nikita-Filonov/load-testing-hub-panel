import { BaseMenuItem } from '@/shared/ui/menus/base-menu-item';
import { FC } from 'react';
import { ShortIntegration } from '@/entities/integration/types/integrations';
import { IntegrationLabelsView } from '@/entities/integration/ui/labels/integration-labels-view';
import { MAP_INTEGRATION_SYSTEM_TYPE_TO_ICON } from '@/entities/integration/ui/labels/integration-system-type-label';

type Props = {
  integration: ShortIntegration;
  onOpenIntegration: (integration: ShortIntegration) => void;
};

export const IntegrationMenuItem: FC<Props> = (props) => {
  const { integration, onOpenIntegration } = props;

  const onOpen = () => onOpenIntegration(integration);

  return (
    <BaseMenuItem
      icon={MAP_INTEGRATION_SYSTEM_TYPE_TO_ICON[integration.systemType]}
      title={`Open ${integration.name}`}
      label={<IntegrationLabelsView integration={integration} />}
      onClick={onOpen}
    />
  );
};
