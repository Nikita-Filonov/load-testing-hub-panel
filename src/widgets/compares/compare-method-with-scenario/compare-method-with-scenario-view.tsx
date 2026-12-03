import { FC } from 'react';

import type { AnalyticsFilters } from '@/entities/analytics/types/results-analytics';
import { useCompareMethodWithScenarioQuery } from '@/entities/comparison';
import { CompareWidgetType } from '@/entities/comparison/types/compare-table-settings';
import { getMethodLabel } from '@/entities/method/lib/utils';
import { ProtocolType } from '@/entities/result/types/method-results';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { QueryContent } from '@/shared/ui/views/query-content';
import { MethodResultCompareView } from '@/widgets/compares/method-result-compare-view';

type CompareMethodWithScenarioViewProps = {
  method: string;
  filters: AnalyticsFilters;
  protocol: ProtocolType;
};

const CompareMethodWithScenarioView: FC<CompareMethodWithScenarioViewProps> = ({ method, filters, protocol }) => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const compareMethodWithScenarioQuery = useCompareMethodWithScenarioQuery(
    {
      ...filters,
      method,
      protocol,
      serviceId: service.id,
      scenarioId: scenario.id
    },
    { enabled: Boolean(scenario.id) }
  );

  if (!scenario.id) return null;

  return (
    <QueryContent query={compareMethodWithScenarioQuery} label="comparison">
      {({ compare }) => (
        <MethodResultCompareView
          sx={{ mt: 3 }}
          title={`Compare ${getMethodLabel({ method, protocol })} method with scenario ${scenario.name}`}

          compare={compare}
          widgetType={CompareWidgetType.CompareMethodWithScenario}
        />
      )}
    </QueryContent>
  );
};

export default CompareMethodWithScenarioView;
