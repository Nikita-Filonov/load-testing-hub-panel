import { WidgetView } from '@/shared/ui/views/widget-view';
import { FC, useState } from 'react';
import { CompareResultWithResultsAverageSummary } from '@/entities/comparison/types/compare-result-with-results';
import { LoadTestResultCompareView } from '@/widgets/compares/load-test-result-compare-view';
import { MethodResultsCompareView } from '@/widgets/compares/method-results-compare-view';
import { BaseLabel } from '@/shared/ui/labels/base-label';
import { CompareWidgetType } from '@/entities/comparison/types/compare-table-settings';
import { CompareMethodResultsHistoryChartsModal } from '@/widgets/compares/ui/modals/compare-method-results-history-charts-modal';
import { MethodResultCompare } from '@/entities/comparison/types/compares';
import { getDefaultMethodResultCompare } from '@/entities/comparison/lib/utils';

type Props = {
  summary: CompareResultWithResultsAverageSummary;
  loadTestResultId: number;
  compareWithLoadTestResults: number[];
};

const CompareResultWithResultsAverageSummaryView: FC<Props> = (props) => {
  const { summary, loadTestResultId, compareWithLoadTestResults } = props;
  const [methodResultCompare, setMethodResultCompare] = useState<MethodResultCompare>(getDefaultMethodResultCompare());
  const [compareMethodResultsHistoryChartsModal, setCompareMethodResultsHistoryChartsModal] = useState(false);

  const onCompareMethodResultsHistory = (compare: MethodResultCompare) => {
    setMethodResultCompare(compare);
    setCompareMethodResultsHistoryChartsModal(true);
  };

  if (compareWithLoadTestResults.length === 0) {
    return null;
  }

  return (
    <WidgetView
      sx={{ mt: 3 }}
      title={'Average summary'}
      label={<BaseLabel label={`Results: ${compareWithLoadTestResults.length}`} color={'info'} />}
      allowClose
      defaultClose
    >
      <LoadTestResultCompareView
        compare={summary.loadTestResultCompare}
        widgetType={CompareWidgetType.CompareResultWithResultsAverageSummary}
      />
      <MethodResultsCompareView
        compares={summary.methodResultCompares}
        widgetType={CompareWidgetType.CompareResultWithResultsAverageSummary}
        onCompareMethodResultsHistory={onCompareMethodResultsHistory}
      />

      <CompareMethodResultsHistoryChartsModal
        modal={compareMethodResultsHistoryChartsModal}
        setModal={setCompareMethodResultsHistoryChartsModal}
        compare={methodResultCompare}
        widgetType={CompareWidgetType.CompareResultWithResultsAverageSummary}
        loadTestResultId={loadTestResultId}
        compareWithLoadTestResults={compareWithLoadTestResults}
      />
    </WidgetView>
  );
};

export default CompareResultWithResultsAverageSummaryView;
