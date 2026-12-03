import { CompareResultWithResults } from '@/entities/comparison/types/CompareResultWithResults';
import { FC, useState } from 'react';
import { WidgetView } from '@/shared/ui/views/WidgetView';
import { LoadTestResultCompareView } from '@/widgets/compares/LoadTestResultCompareView';
import { MethodResultsCompareView } from '@/widgets/compares/MethodResultsCompareView';
import { getLoadTestResultTitle } from '@/entities/result/lib/Utils';
import { ShortLoadTestResultLabelsView } from '@/entities/result/ui/labels/LoadTestResults/ShortLoadTestResultLabelsView';
import { CompareWidgetType } from '@/entities/comparison/types/CompareTableSettings';
import { LoadTestResultListItemMenu } from '@/features/result/ui/menus/LoadTestsResults/LoadTestResultListItemMenu';
import { ShortLoadTestResult } from '@/entities/result/types/LoadTestResults';
import { MethodResultCompare } from '@/entities/comparison/types/Compares';
import { CompareMethodResultsHistoryChartsModal } from '@/widgets/compares/ui/modals/CompareMethodResultsHistoryChartsModal';
import { getDefaultMethodResultCompare } from '@/entities/comparison/lib/Utils';

type Props = {
  compare: CompareResultWithResults;
  loadTestResultId: number;
  onScenarioDetails: (result: ShortLoadTestResult) => void;
};

export const CompareResultWithResultsSingleView: FC<Props> = (props) => {
  const { compare, loadTestResultId, onScenarioDetails } = props;
  const [methodResultCompare, setMethodResultCompare] = useState<MethodResultCompare>(getDefaultMethodResultCompare());
  const [compareMethodResultsHistoryChartsModal, setCompareMethodResultsHistoryChartsModal] = useState(false);

  const onCompareMethodResultsHistory = (compare: MethodResultCompare) => {
    setMethodResultCompare(compare);
    setCompareMethodResultsHistoryChartsModal(true);
  };

  return (
    <WidgetView
      sx={{ mt: 3 }}
      title={getLoadTestResultTitle(compare.compareWithLoadTestResult)}
      label={<ShortLoadTestResultLabelsView result={compare.compareWithLoadTestResult} />}
      actions={[
        {
          content: (
            <LoadTestResultListItemMenu
              result={compare.compareWithLoadTestResult}
              onScenarioDetails={onScenarioDetails}
            />
          )
        }
      ]}
      allowClose
      defaultClose
    >
      <LoadTestResultCompareView
        compare={compare.loadTestResultCompare}
        widgetType={CompareWidgetType.CompareResultWithResults}
      />
      <MethodResultsCompareView
        compares={compare.methodResultCompares}
        widgetType={CompareWidgetType.CompareResultWithResults}
        onCompareMethodResultsHistory={onCompareMethodResultsHistory}
      />

      <CompareMethodResultsHistoryChartsModal
        modal={compareMethodResultsHistoryChartsModal}
        setModal={setCompareMethodResultsHistoryChartsModal}
        compare={methodResultCompare}
        widgetType={CompareWidgetType.CompareResultWithResults}
        loadTestResultId={loadTestResultId}
        compareWithLoadTestResults={[compare.compareWithLoadTestResult.id]}
      />
    </WidgetView>
  );
};
