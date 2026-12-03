import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { useQuery } from '@tanstack/react-query';
import { integrationsApi } from '@/entities/integration/api/integrations-api';
import { SettingsView } from '@/shared/ui/views/SettingsView';
import { useMemo, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import { EmptyView } from '@/shared/ui/views/EmptyView';
import { SearchTextField } from '@/shared/ui/text-fields/SearchTextField';
import List from '@mui/material/List';
import { Integration } from '@/entities/integration/types/Integrations';
import { IntegrationListItem } from '@/features/integration/ui/list-items/IntegrationListItem';
import { INITIAL_INTEGRATIONS } from '@/entities/integration/model/InitialState';
import { CreateIntegrationModal } from '@/features/integration/ui/modals/CreateIntegrationModal';
import UpdateIntegrationModal from '@/features/integration/ui/modals/UpdateIntegrationModal';
import { IntegrationDetailsModal } from '@/widgets/integrations/ui/modals/IntegrationDetailsModal';

const IntegrationsListView = () => {
  const service = useSelectedService();

  const [search, setSearch] = useState('');
  const [integration, setIntegration] = useState<Integration>(INITIAL_INTEGRATIONS.integration);
  const [createIntegrationModal, setCreateIntegrationModal] = useState(false);
  const [updateIntegrationModal, setUpdateIntegrationModal] = useState(false);
  const [integrationDetailsModal, setIntegrationDetailsModal] = useState(false);

  const integrationsQuery = useQuery({
    ...integrationsApi.getIntegrations({ serviceId: service.id }),
    enabled: Boolean(service.id)
  });
  const integrations = integrationsQuery.data?.integrations ?? INITIAL_INTEGRATIONS.integrations;

  const filteredIntegrations = useMemo(
    () => integrations.filter((integration) => integration.name.toLowerCase().includes(search.toLowerCase())),
    [search, integrations]
  );

  const onCreateIntegration = () => setCreateIntegrationModal(true);

  const onUpdateIntegration = (integration: Integration) => {
    setIntegration(integration);
    setUpdateIntegrationModal(true);
  };

  const onIntegrationDetails = (integration: Integration) => {
    setIntegration(integration);
    setIntegrationDetailsModal(true);
  };

  return (
    <SettingsView
      title={'Integrations'}
      loading={integrationsQuery.isFetching}
      actions={[{ icon: <AddIcon />, onClick: onCreateIntegration, disabled: !service.id }]}
    >
      {integrations.length === 0 && !integrationsQuery.isFetching && (
        <EmptyView
          title={'There is no integrations'}
          description={'To create a integration, click on the plus sign in the upper right corner'}
        />
      )}
      {integrations.length > 0 && !integrationsQuery.isFetching && (
        <SearchTextField sx={{ mb: 2, mt: 0 }} value={search} onChange={setSearch} placeholder={'Search by name'} />
      )}
      <List dense>
        {filteredIntegrations.map((item) => (
          <IntegrationListItem
            key={item.id}
            integration={item}
            onUpdateIntegration={onUpdateIntegration}
            onIntegrationDetails={onIntegrationDetails}
          />
        ))}
      </List>
      <CreateIntegrationModal
        modal={createIntegrationModal}
        setModal={setCreateIntegrationModal}
        serviceId={service.id}
      />
      <UpdateIntegrationModal
        modal={updateIntegrationModal}
        setModal={setUpdateIntegrationModal}
        integrationId={integration.id}
      />
      <IntegrationDetailsModal
        modal={integrationDetailsModal}
        setModal={setIntegrationDetailsModal}
        integrationId={integration.id}
      />
    </SettingsView>
  );
};

export default IntegrationsListView;
