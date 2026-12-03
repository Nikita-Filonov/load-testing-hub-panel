import HubOutlinedIcon from '@mui/icons-material/HubOutlined';
import { FC, useState } from 'react';

import { useBuildIntegrationURL, useShortIntegrationsQuery } from '@/entities/integration';
import { INITIAL_INTEGRATIONS } from '@/entities/integration/model/InitialState';
import { ShortIntegration } from '@/entities/integration/types/Integrations';
import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { IntegrationMenuItem } from '@/features/integration/ui/menu-items/IntegrationMenuItem';
import { BaseMenu } from '@/shared/ui/menus/BaseMenu';

type Props = {
  loadTestResultId: number;
};

const IntegrationsMenu: FC<Props> = ({ loadTestResultId }) => {
  const service = useSelectedService();

  const mutation = useBuildIntegrationURL();
  const [menu, setMenu] = useState<null | HTMLElement>(null);

  const shortIntegrationsQuery = useShortIntegrationsQuery({ serviceId: service.id }, { enabled: Boolean(service.id) });
  const integrations = shortIntegrationsQuery.data?.integrations ?? INITIAL_INTEGRATIONS.shortIntegrations;

  const onClose = () => setMenu(null);

  const onOpenIntegrationUrl = async (integration: ShortIntegration) => {
    mutation.mutate(
      {
        systemType: integration.systemType,
        integrationId: integration.id,
        loadTestResultId
      },
      { onSuccess: (response) => window.open(response.integrationUrl, '_blank'), onSettled: onClose }
    );
  };

  return (
    <BaseMenu
      menu={menu}
      setMenu={setMenu}
      icon={<HubOutlinedIcon />}
      loading={mutation.isPending}
      disabled={integrations.length === 0 || shortIntegrationsQuery.isFetching}
    >
      {integrations.map((integration, index) => (
        <IntegrationMenuItem key={index} integration={integration} onOpenIntegration={onOpenIntegrationUrl} />
      ))}
    </BaseMenu>
  );
};

export default IntegrationsMenu;
