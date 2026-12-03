import { FC } from 'react';

import { useDeleteScenario } from '@/entities/scenario';
import { DeleteModal } from '@/shared/ui/modals/delete-modal';

type DeleteScenarioModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  scenarioId: number;
};

export const DeleteScenarioModal: FC<DeleteScenarioModalProps> = (props) => {
  const { modal, setModal, scenarioId } = props;
  const mutation = useDeleteScenario();

  const onClose = () => setModal(false);

  const onDelete = () => {
    mutation.mutate(scenarioId, { onSuccess: onClose });
  };

  return (
    <DeleteModal
      title={'Delete scenario?'}
      modal={modal}
      setModal={setModal}
      onConfirm={onDelete}
      confirmLoading={mutation.isPending}
    />
  );
};
