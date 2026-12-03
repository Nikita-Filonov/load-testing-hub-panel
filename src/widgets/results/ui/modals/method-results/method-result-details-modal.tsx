import { FC } from 'react';
import { BaseModal } from '@/shared/ui/modals/base-modal';
import MethodResultDetailsView from '@/widgets/results/method-results/method-result-details-view';
import MethodResultsHistoryChartsView from '@/widgets/results/method-results-history/method-results-history-charts-view';

type MethodResultDetailsModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  methodResultId: number;
};

export const MethodResultDetailsModal: FC<MethodResultDetailsModalProps> = (props) => {
  const { modal, setModal, methodResultId } = props;

  return (
    <BaseModal title={'Method result details'} modal={modal} setModal={setModal} maxWidth={'lg'}>
      <MethodResultDetailsView methodResultId={methodResultId} />

      <MethodResultsHistoryChartsView methodResultId={methodResultId} />
    </BaseModal>
  );
};
