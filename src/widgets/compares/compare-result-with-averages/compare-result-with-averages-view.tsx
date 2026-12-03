import { FC } from 'react';

import type { AnalyticsFilters } from '@/entities/analytics/types/results-analytics';
import { useCompareResultWithAveragesQuery } from '@/entities/comparison';
import { CompareWidgetType } from '@/entities/comparison/types/compare-table-settings';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { BoxView } from '@/shared/ui/views/box-view';
import { QueryContent } from '@/shared/ui/views/query-content';
import { LoadTestResultCompareView } from '@/widgets/compares/load-test-result-compare-view';
import { MethodResultsCompareView } from '@/widgets/compares/method-results-compare-view';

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
