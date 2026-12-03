import { FC } from 'react';

import { useIntegrationQuery } from '@/entities/integration';
import { INITIAL_INTEGRATIONS } from '@/entities/integration/model/initial-state';
import { IntegrationEnvironmentTypeLabel } from '@/entities/integration/ui/labels/integration-environment-type-label';
import { IntegrationSystemTypeLabel } from '@/entities/integration/ui/labels/integration-system-type-label';
import { BaseInfoRowView } from '@/shared/ui/views/base-info-row-view';
import { BoxView } from '@/shared/ui/views/box-view';
import { WidgetInfoRowsView } from '@/shared/ui/views/widget-info-rows-view';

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
