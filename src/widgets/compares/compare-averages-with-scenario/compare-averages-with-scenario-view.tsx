import { FC } from 'react';

import type { AnalyticsFilters } from '@/entities/analytics/types/results-analytics';
import { useCompareAveragesWithScenarioQuery } from '@/entities/comparison';
import { CompareWidgetType } from '@/entities/comparison/types/compare-table-settings';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { QueryContent } from '@/shared/ui/views/query-content';
import { LoadTestResultCompareView } from '@/widgets/compares/load-test-result-compare-view';

type CompareAveragesWithScenarioViewProps = {
  filters: AnalyticsFilters;
};

const CompareAveragesWithScenarioView: FC<CompareAveragesWithScenarioViewProps> = ({ filters }) => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const compareAveragesWithScenarioQuery = useCompareAveragesWithScenarioQuery(
    {
      ...filters,
      serviceId: service.id,
      scenarioId: scenario.id
    },
    { enabled: Boolean(scenario.name !== '') }
  );

  if (scenario.name === '') return null;

  return (
    <QueryContent query={compareAveragesWithScenarioQuery} label="comparison">
      {({ compare }) => (
        <LoadTestResultCompareView
          title={`Compare average values with scenario ${scenario.name}`}
          compare={compare}

          widgetType={CompareWidgetType.CompareAveragesWithScenario}
        />
      )}
    </QueryContent>
  );
};

export default CompareAveragesWithScenarioView;
