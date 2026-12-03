import { BaseModal } from '@/shared/ui/modals/base-modal';
import { FC } from 'react';
import ExceptionResultDetailsView from '@/widgets/results/exception-results/exception-result-details-view';

type ExceptionResultDetailsModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  exceptionResultId: number;
};

export const ExceptionResultDetailsModal: FC<ExceptionResultDetailsModalProps> = (props) => {
  const { modal, setModal, exceptionResultId } = props;

  return (
    <BaseModal title={'Exception result details'} modal={modal} setModal={setModal}>
      <ExceptionResultDetailsView exceptionResultId={exceptionResultId} />
    </BaseModal>
  );
};
