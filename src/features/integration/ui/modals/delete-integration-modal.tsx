import { FC } from 'react';

import { useDeleteIntegration } from '@/entities/integration';
import { DeleteModal } from '@/shared/ui/modals/delete-modal';

type DeleteIntegrationModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  integrationId: number;
};

export const DeleteIntegrationModal: FC<DeleteIntegrationModalProps> = (props) => {
  const { modal, setModal, integrationId } = props;
  const mutation = useDeleteIntegration();

  const onClose = () => setModal(false);

  const onDelete = () => {
    mutation.mutate(integrationId, { onSuccess: onClose });
  };

  return (
    <DeleteModal
      title={'Delete integration?'}
      modal={modal}
      setModal={setModal}
      onConfirm={onDelete}
      confirmLoading={mutation.isPending}
    />
  );
};
