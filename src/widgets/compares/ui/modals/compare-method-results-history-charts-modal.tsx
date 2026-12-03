import { BaseModal } from '@/shared/ui/modals/base-modal';
import { FC } from 'react';
import { CompareMethodResultsHistoryChartsView } from '@/widgets/compares/compare-method-results-history/compare-method-results-history-charts-view';
import { CompareWidgetType } from '@/entities/comparison/types/compare-table-settings';
import { MethodResultCompareView } from '@/widgets/compares/method-result-compare-view';
import { MethodResultCompare } from '@/entities/comparison/types/compares';
import { getMethodLabel } from '@/entities/method/lib/utils';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  compare: MethodResultCompare;
  widgetType: CompareWidgetType;
  loadTestResultId: number;
  compareWithLoadTestResults: number[];
};

export const CompareMethodResultsHistoryChartsModal: FC<Props> = (props) => {
  const { modal, setModal, compare, widgetType, loadTestResultId, compareWithLoadTestResults } = props;

  return (
    <BaseModal title={'Comparison charts'} modal={modal} setModal={setModal} maxWidth={'lg'}>
      <MethodResultCompareView
        sx={{ mt: 0 }}
        title={`Comparison of ${getMethodLabel(compare)} method values`}
        loading={false}
        compare={compare}
        widgetType={widgetType}
      />
      <CompareMethodResultsHistoryChartsView
        method={compare.method}
        protocol={compare.protocol}
        loadTestResultId={loadTestResultId}
        compareWithLoadTestResults={compareWithLoadTestResults}
      />
    </BaseModal>
  );
};
