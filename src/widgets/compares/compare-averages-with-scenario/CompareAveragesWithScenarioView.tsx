import { FC } from 'react';

import type { AnalyticsFilters } from '@/entities/analytics/types/ResultsAnalytics';
import { useCompareAveragesWithScenarioQuery } from '@/entities/comparison';
import { CompareWidgetType } from '@/entities/comparison/types/CompareTableSettings';
import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { QueryContent } from '@/shared/ui/views/QueryContent';
import { LoadTestResultCompareView } from '@/widgets/compares/LoadTestResultCompareView';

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
