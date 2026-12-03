import { useQuery } from '@tanstack/react-query';
import { integrationsApi } from '@/entities/integration/api/integrations-api';
import { INITIAL_INTEGRATIONS } from '@/entities/integration/model/InitialState';
import { WidgetInfoRowsView } from '@/shared/ui/views/WidgetInfoRowsView';
import { BaseInfoRowView } from '@/shared/ui/views/BaseInfoRowView';
import { FC } from 'react';
import { BoxView } from '@/shared/ui/views/BoxView';
import { IntegrationEnvironmentTypeLabel } from '@/entities/integration/ui/labels/IntegrationEnvironmentTypeLabel';
import { IntegrationSystemTypeLabel } from '@/entities/integration/ui/labels/IntegrationSystemTypeLabel';

type IntegrationViewProps = {
  integrationId: number;
};

const IntegrationView: FC<IntegrationViewProps> = ({ integrationId }) => {
  const integrationQuery = useQuery({
    ...integrationsApi.getIntegration(integrationId),
    enabled: Boolean(integrationId)
  });
  const integration = integrationQuery.data?.integration ?? INITIAL_INTEGRATIONS.integration;

  return (
    <BoxView loading={integrationQuery.isFetching} containerSx={{ mt: 0 }}>
      <WidgetInfoRowsView containerSx={{ mt: 0 }}>
        <BaseInfoRowView name={'ID'} value={integration.id} />
        <BaseInfoRowView name={'Name'} value={integration.name} />
        <BaseInfoRowView name={'Order index'} value={integration.orderIndex} />
        <BaseInfoRowView name={'System type'} component={<IntegrationSystemTypeLabel integration={integration} />} />
        <BaseInfoRowView
          name={'Environment type'}
          component={<IntegrationEnvironmentTypeLabel integration={integration} />}
        />
        <BaseInfoRowView name={'URL template'} value={integration.urlTemplate} />
      </WidgetInfoRowsView>
    </BoxView>
  );
};

export default IntegrationView;
