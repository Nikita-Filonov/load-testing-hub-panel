import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { useQuery } from '@tanstack/react-query';
import { compareResultWithAveragesApi } from '@/entities/comparison/api/compare-result-with-averages-api';
import { QueryContent } from '@/shared/ui/views/QueryContent';
import { LoadTestResultCompareView } from '@/widgets/compares/LoadTestResultCompareView';
import { MethodResultsCompareView } from '@/widgets/compares/MethodResultsCompareView';
import { FC } from 'react';
import type { AnalyticsFilters } from '@/entities/analytics/types/ResultsAnalytics';
import { BoxView } from '@/shared/ui/views/BoxView';
import { CompareWidgetType } from '@/entities/comparison/types/CompareTableSettings';

type CompareResultWithAveragesViewProps = {
  filters: AnalyticsFilters;
  loadTestResultId: number;
};

const CompareResultWithAveragesView: FC<CompareResultWithAveragesViewProps> = ({ filters, loadTestResultId }) => {
  const scenario = useSelectedScenario();

  const compareResultWithAveragesQuery = useQuery({
    ...compareResultWithAveragesApi.getCompareResultWithAverages({
      ...filters,
      scenarioId: scenario.id,
      loadTestResultId
    }),
    enabled: Boolean(loadTestResultId)
  });

  return (
    <QueryContent query={compareResultWithAveragesQuery} label="comparison">
      {({ compare }) => (
        <BoxView containerSx={{ mt: 0 }}>
          <LoadTestResultCompareView
            compare={compare.loadTestResultCompare}
            widgetType={CompareWidgetType.CompareResultWithAverages}
          />
          <MethodResultsCompareView
            compares={compare.methodResultCompares}
            widgetType={CompareWidgetType.CompareResultWithAverages}
          />
        </BoxView>
      )}
    </QueryContent>
  );
};

export default CompareResultWithAveragesView;
