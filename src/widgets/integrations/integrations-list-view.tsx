import AddIcon from '@mui/icons-material/Add';
import List from '@mui/material/List';
import { useMemo, useState } from 'react';

import { useIntegrationsQuery } from '@/entities/integration';
import { INITIAL_INTEGRATIONS } from '@/entities/integration/model/initial-state';
import { Integration } from '@/entities/integration/types/integrations';
import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { IntegrationListItem } from '@/features/integration/ui/list-items/integration-list-item';
import { CreateIntegrationModal } from '@/features/integration/ui/modals/create-integration-modal';
import UpdateIntegrationModal from '@/features/integration/ui/modals/update-integration-modal';
import { SearchTextField } from '@/shared/ui/text-fields/search-text-field';
import { EmptyView } from '@/shared/ui/views/empty-view';
import { SettingsView } from '@/shared/ui/views/settings-view';
import { IntegrationDetailsModal } from '@/widgets/integrations/ui/modals/integration-details-modal';

const IntegrationsListView = () => {
  const service = useSelectedService();

  const [search, setSearch] = useState('');
  const [integration, setIntegration] = useState<Integration>(INITIAL_INTEGRATIONS.integration);
  const [createIntegrationModal, setCreateIntegrationModal] = useState(false);
  const [updateIntegrationModal, setUpdateIntegrationModal] = useState(false);
  const [integrationDetailsModal, setIntegrationDetailsModal] = useState(false);

  const integrationsQuery = useIntegrationsQuery({ serviceId: service.id }, { enabled: Boolean(service.id) });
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
