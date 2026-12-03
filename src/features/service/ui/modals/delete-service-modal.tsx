import { FC } from 'react';

import { useDeleteService } from '@/entities/service';
import { DeleteModal } from '@/shared/ui/modals/delete-modal';

type DeleteServiceModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  serviceId: number;
};

export const DeleteServiceModal: FC<DeleteServiceModalProps> = (props) => {
  const { modal, setModal, serviceId } = props;
  const mutation = useDeleteService();

  const onClose = () => setModal(false);

  const onDelete = () => {
    mutation.mutate(serviceId, { onSuccess: onClose });
  };

  return (
    <DeleteModal
      title={'Delete service?'}
      modal={modal}
      setModal={setModal}
      onConfirm={onDelete}
      confirmLoading={mutation.isPending}
    />
  );
};
