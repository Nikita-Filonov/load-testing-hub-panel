import { BaseLabel } from '@/shared/ui/labels/BaseLabel';
import { FC, ReactElement } from 'react';
import { IntegrationSystemType, ShortIntegration } from '@/entities/integration/types/Integrations';
import { GrafanaIcon } from '@/entities/integration/ui/icons/GrafanaIcon';
import { KibanaIcon } from '@/entities/integration/ui/icons/KibanaIcon';
import { KubernetesIcon } from '@/entities/integration/ui/icons/KubernetesIcon';

type Props = {
  integration: ShortIntegration;
};

export const MAP_INTEGRATION_SYSTEM_TYPE_TO_ICON: Record<IntegrationSystemType, ReactElement> = {
  [IntegrationSystemType.Kibana]: <KibanaIcon />,
  [IntegrationSystemType.Grafana]: <GrafanaIcon />,
  [IntegrationSystemType.Kubernetes]: <KubernetesIcon />
};

export const IntegrationSystemTypeLabel: FC<Props> = ({ integration }) => {
  return (
    <BaseLabel
      sx={{ ml: 1 }}
      icon={MAP_INTEGRATION_SYSTEM_TYPE_TO_ICON[integration.systemType]}
      label={integration.systemType}
      color={'default'}
    />
  );
};
