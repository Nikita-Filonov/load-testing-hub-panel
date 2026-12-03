import { FC } from 'react';

import { useCompareResultWithScenarioQuery } from '@/entities/comparison';
import { CompareWidgetType } from '@/entities/comparison/types/compare-table-settings';
import { BoxView } from '@/shared/ui/views/box-view';
import { QueryContent } from '@/shared/ui/views/query-content';
import { LoadTestResultCompareView } from '@/widgets/compares/load-test-result-compare-view';
import { MethodResultsCompareView } from '@/widgets/compares/method-results-compare-view';
import ScenarioDetailsView from '@/widgets/scenarios/scenario-details-view';

type CompareResultWithScenarioViewProps = {
  loadTestResultId: number;
};

const CompareResultWithScenarioView: FC<CompareResultWithScenarioViewProps> = (props) => {
  const { loadTestResultId } = props;

  const compareResultWithScenarioQuery = useCompareResultWithScenarioQuery({ loadTestResultId });

  return (
    <QueryContent query={compareResultWithScenarioQuery} label="comparison">
      {({ compare }) => (
        <BoxView containerSx={{ mt: 0 }}>
          <ScenarioDetailsView widget scenarioId={compare.scenario.id} />

          <LoadTestResultCompareView
            compare={compare.loadTestResultCompare}
            widgetType={CompareWidgetType.CompareResultWithScenario}
          />
          <MethodResultsCompareView
            compares={compare.methodResultCompares}
            widgetType={CompareWidgetType.CompareResultWithScenario}
          />
        </BoxView>
      )}
    </QueryContent>
  );
};

export default CompareResultWithScenarioView;
