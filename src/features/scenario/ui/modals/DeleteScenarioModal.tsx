import { useDeleteScenario } from '@/entities/scenario/api/scenarios-mutations';
import { FC } from 'react';
import { DeleteModal } from '@/shared/ui/modals/DeleteModal';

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
