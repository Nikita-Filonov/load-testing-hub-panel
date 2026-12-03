import { FC } from 'react';

import { useDeleteLoadTestResult } from '@/entities/result';
import { DeleteModal } from '@/shared/ui/modals/delete-modal';

type DeleteLoadTestResultModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  loadTestResultId: number;
};

export const DeleteLoadTestResultModal: FC<DeleteLoadTestResultModalProps> = (props) => {
  const { modal, setModal, loadTestResultId } = props;
  const mutation = useDeleteLoadTestResult();

  const onClose = () => setModal(false);

  const onDelete = () => {
    mutation.mutate(loadTestResultId, { onSuccess: onClose });
  };

  return (
    <DeleteModal
      title={'Delete load tests result?'}
      modal={modal}
      setModal={setModal}
      onConfirm={onDelete}
      confirmLoading={mutation.isPending}
    />
  );
};
