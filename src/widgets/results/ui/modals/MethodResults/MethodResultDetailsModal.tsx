import { FC } from 'react';
import { BaseModal } from '@/shared/ui/modals/BaseModal';
import MethodResultDetailsView from '@/widgets/results/method-results/MethodResultDetailsView';
import MethodResultsHistoryChartsView from '@/widgets/results/method-results-history/MethodResultsHistoryChartsView';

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
