import { FC } from 'react';

import { useIntegrationQuery } from '@/entities/integration';
import { INITIAL_INTEGRATIONS } from '@/entities/integration/model/InitialState';
import { IntegrationEnvironmentTypeLabel } from '@/entities/integration/ui/labels/IntegrationEnvironmentTypeLabel';
import { IntegrationSystemTypeLabel } from '@/entities/integration/ui/labels/IntegrationSystemTypeLabel';
import { BaseInfoRowView } from '@/shared/ui/views/BaseInfoRowView';
import { BoxView } from '@/shared/ui/views/BoxView';
import { WidgetInfoRowsView } from '@/shared/ui/views/WidgetInfoRowsView';

type IntegrationViewProps = {
  integrationId: number;
};

const IntegrationView: FC<IntegrationViewProps> = ({ integrationId }) => {
  const integrationQuery = useIntegrationQuery(integrationId, { enabled: Boolean(integrationId) });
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
