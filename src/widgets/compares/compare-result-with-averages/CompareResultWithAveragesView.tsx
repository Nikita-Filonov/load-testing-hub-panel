import { FC } from 'react';

import type { AnalyticsFilters } from '@/entities/analytics/types/ResultsAnalytics';
import { useCompareResultWithAveragesQuery } from '@/entities/comparison';
import { CompareWidgetType } from '@/entities/comparison/types/CompareTableSettings';
import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { BoxView } from '@/shared/ui/views/BoxView';
import { QueryContent } from '@/shared/ui/views/QueryContent';
import { LoadTestResultCompareView } from '@/widgets/compares/LoadTestResultCompareView';
import { MethodResultsCompareView } from '@/widgets/compares/MethodResultsCompareView';

type CompareResultWithAveragesViewProps = {
  filters: AnalyticsFilters;
  loadTestResultId: number;
};

const CompareResultWithAveragesView: FC<CompareResultWithAveragesViewProps> = ({ filters, loadTestResultId }) => {
  const scenario = useSelectedScenario();

  const compareResultWithAveragesQuery = useCompareResultWithAveragesQuery(
    {
      ...filters,
      scenarioId: scenario.id,
      loadTestResultId
    },
    { enabled: Boolean(loadTestResultId) }
  );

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
