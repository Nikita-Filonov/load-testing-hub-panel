import { BaseLabelsView } from '@/shared/ui/labels/base-labels-view';
import { FC } from 'react';
import { ShortIntegration } from '@/entities/integration/types/integrations';
import { IntegrationSystemTypeLabel } from './integration-system-type-label';
import { IntegrationEnvironmentTypeLabel } from './integration-environment-type-label';

type Props = {
  integration: ShortIntegration;
};

export const IntegrationLabelsView: FC<Props> = ({ integration }) => {
  return (
    <BaseLabelsView>
      <IntegrationSystemTypeLabel integration={integration} />
      <IntegrationEnvironmentTypeLabel integration={integration} />
    </BaseLabelsView>
  );
};
