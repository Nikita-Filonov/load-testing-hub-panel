import { BaseLabel } from '@/shared/ui/labels/base-label';
import { FC, ReactElement } from 'react';
import { IntegrationSystemType, ShortIntegration } from '@/entities/integration/types/integrations';
import { GrafanaIcon } from '@/entities/integration/ui/icons/grafana-icon';
import { KibanaIcon } from '@/entities/integration/ui/icons/kibana-icon';
import { KubernetesIcon } from '@/entities/integration/ui/icons/kubernetes-icon';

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
