import { FC } from 'react';

import { useCompareResultWithScenarioQuery } from '@/entities/comparison';
import { CompareWidgetType } from '@/entities/comparison/types/CompareTableSettings';
import { BoxView } from '@/shared/ui/views/BoxView';
import { QueryContent } from '@/shared/ui/views/QueryContent';
import { LoadTestResultCompareView } from '@/widgets/compares/LoadTestResultCompareView';
import { MethodResultsCompareView } from '@/widgets/compares/MethodResultsCompareView';
import ScenarioDetailsView from '@/widgets/scenarios/ScenarioDetailsView';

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
