import { CompareResultWithResults } from '@/entities/comparison/types/compare-result-with-results';
import { FC, useState } from 'react';
import { WidgetView } from '@/shared/ui/views/widget-view';
import { LoadTestResultCompareView } from '@/widgets/compares/load-test-result-compare-view';
import { MethodResultsCompareView } from '@/widgets/compares/method-results-compare-view';
import { getLoadTestResultTitle } from '@/entities/result/lib/utils';
import { ShortLoadTestResultLabelsView } from '@/entities/result/ui/labels/load-test-results/short-load-test-result-labels-view';
import { CompareWidgetType } from '@/entities/comparison/types/compare-table-settings';
import { LoadTestResultListItemMenu } from '@/features/result/ui/menus/load-tests-results/load-test-result-list-item-menu';
import { ShortLoadTestResult } from '@/entities/result/types/load-test-results';
import { MethodResultCompare } from '@/entities/comparison/types/compares';
import { CompareMethodResultsHistoryChartsModal } from '@/widgets/compares/ui/modals/compare-method-results-history-charts-modal';
import { getDefaultMethodResultCompare } from '@/entities/comparison/lib/utils';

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
