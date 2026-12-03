import { BaseLabelsView } from '@/shared/ui/labels/BaseLabelsView';
import { FC } from 'react';
import { ShortIntegration } from '@/entities/integration/types/Integrations';
import { IntegrationSystemTypeLabel } from './IntegrationSystemTypeLabel';
import { IntegrationEnvironmentTypeLabel } from './IntegrationEnvironmentTypeLabel';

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
