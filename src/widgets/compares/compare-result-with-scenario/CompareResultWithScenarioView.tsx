import { useQuery } from '@tanstack/react-query';
import { compareResultWithScenarioApi } from '@/entities/comparison/api/compare-result-with-scenario-api';
import { QueryContent } from '@/shared/ui/views/QueryContent';
import { LoadTestResultCompareView } from '@/widgets/compares/LoadTestResultCompareView';
import { MethodResultsCompareView } from '@/widgets/compares/MethodResultsCompareView';
import { FC } from 'react';
import { BoxView } from '@/shared/ui/views/BoxView';
import { CompareWidgetType } from '@/entities/comparison/types/CompareTableSettings';
import ScenarioDetailsView from '@/widgets/scenarios/ScenarioDetailsView';

type CompareResultWithScenarioViewProps = {
  loadTestResultId: number;
};

const CompareResultWithScenarioView: FC<CompareResultWithScenarioViewProps> = (props) => {
  const { loadTestResultId } = props;

  const compareResultWithScenarioQuery = useQuery(
    compareResultWithScenarioApi.getCompareResultWithScenario({ loadTestResultId })
  );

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
