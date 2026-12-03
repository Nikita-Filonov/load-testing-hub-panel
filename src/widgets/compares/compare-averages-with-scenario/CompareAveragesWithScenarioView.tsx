import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { useQuery } from '@tanstack/react-query';
import { compareAveragesWithScenarioApi } from '@/entities/comparison/api/compare-averages-with-scenario-api';
import { QueryContent } from '@/shared/ui/views/QueryContent';
import type { AnalyticsFilters } from '@/entities/analytics/types/ResultsAnalytics';
import { FC } from 'react';
import { LoadTestResultCompareView } from '@/widgets/compares/LoadTestResultCompareView';
import { CompareWidgetType } from '@/entities/comparison/types/CompareTableSettings';

type CompareAveragesWithScenarioViewProps = {
  filters: AnalyticsFilters;
};

const CompareAveragesWithScenarioView: FC<CompareAveragesWithScenarioViewProps> = ({ filters }) => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const compareAveragesWithScenarioQuery = useQuery({
    ...compareAveragesWithScenarioApi.getCompareAveragesWithScenario({
      ...filters,
      serviceId: service.id,
      scenarioId: scenario.id
    }),
    enabled: Boolean(scenario.name !== '')
  });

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
