import { FC } from 'react';

import type { AnalyticsFilters } from '@/entities/analytics/types/results-analytics';
import { useMethodDetailsQuery } from '@/entities/method';
import { getMethodLabel } from '@/entities/method/lib/utils';
import { INITIAL_METHODS } from '@/entities/method/model/initial-state';
import { ProtocolType } from '@/entities/result/types/method-results';
import { MethodResultProtocolLabel } from '@/entities/result/ui/labels/method-results/method-result-protocol-label';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { WidgetView } from '@/shared/ui/views/widget-view';
import { BaseMethodResultDetailsView } from '@/widgets/results/method-results/base-method-result-details-view';

type MethodDetailsViewProps = {
  method: string;
  filters: AnalyticsFilters;
  protocol: ProtocolType;
};

const MethodDetailsView: FC<MethodDetailsViewProps> = ({ method, filters, protocol }) => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const methodDetailsQuery = useMethodDetailsQuery(
    { method, protocol, ...filters, serviceId: service.id, scenarioId: scenario.id },
    { enabled: Boolean(method) }
  );
  const details = methodDetailsQuery.data?.details ?? INITIAL_METHODS.methodDetails;

  return (
    <WidgetView
      sx={{ mt: 3 }}
      title={`Average values for ${getMethodLabel(details)} method`}
      label={<MethodResultProtocolLabel protocol={details.protocol} />}
      loading={methodDetailsQuery.isFetching}
    >
      <BaseMethodResultDetailsView details={details} />
    </WidgetView>
  );
};

export default MethodDetailsView;
