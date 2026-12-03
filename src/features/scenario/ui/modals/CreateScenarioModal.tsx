import { getValidationErrors } from '@/shared/api/http/HTTPClient';
import { useCreateScenario } from '@/entities/scenario/api/scenarios-mutations';
import { BaseModal } from '@/shared/ui/modals/BaseModal';
import { FC, useEffect, useState } from 'react';
import { CreateScenarioForm } from '@/features/scenario/ui/forms/CreateScenarioForm';
import { CreateScenarioRequest } from '@/entities/scenario/types/Scenarios';
import { getDefaultCreateScenarioRequest } from '@/entities/scenario/lib/Utils';

type CreateScenarioModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  serviceId: number;
};

export const CreateScenarioModal: FC<CreateScenarioModalProps> = (props) => {
  const { modal, setModal, serviceId } = props;
  const mutation = useCreateScenario();
  const validationErrors = getValidationErrors(mutation.error);
  const [request, setRequest] = useState<CreateScenarioRequest>(getDefaultCreateScenarioRequest());

  useEffect(() => {
    if (modal) {
      setRequest(getDefaultCreateScenarioRequest());
    }
  }, [modal]);

  const onClose = () => {
    setModal(false);
    mutation.reset();
  };

  const onCreate = () => {
    mutation.mutate({ ...request, serviceId }, { onSuccess: onClose });
  };

  return (
    <BaseModal
      title={'Create scenario'}
      modal={modal}
      setModal={setModal}
      onCancel={onClose}
      onConfirm={onCreate}
      confirmLoading={mutation.isPending}
    >
      <CreateScenarioForm request={request} setRequest={setRequest} validationErrors={validationErrors} />
    </BaseModal>
  );
};
