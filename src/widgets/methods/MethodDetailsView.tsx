import { FC } from 'react';

import type { AnalyticsFilters } from '@/entities/analytics/types/ResultsAnalytics';
import { useMethodDetailsQuery } from '@/entities/method';
import { getMethodLabel } from '@/entities/method/lib/Utils';
import { INITIAL_METHODS } from '@/entities/method/model/InitialState';
import { ProtocolType } from '@/entities/result/types/MethodResults';
import { MethodResultProtocolLabel } from '@/entities/result/ui/labels/MethodResults/MethodResultProtocolLabel';
import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { WidgetView } from '@/shared/ui/views/WidgetView';
import { BaseMethodResultDetailsView } from '@/widgets/results/method-results/BaseMethodResultDetailsView';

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
