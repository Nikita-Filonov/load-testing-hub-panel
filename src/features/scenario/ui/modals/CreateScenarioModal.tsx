import { FC, useEffect, useState } from 'react';

import { useCreateScenario } from '@/entities/scenario';
import { getDefaultCreateScenarioRequest } from '@/entities/scenario/lib/Utils';
import { CreateScenarioRequest } from '@/entities/scenario/types/Scenarios';
import { CreateScenarioForm } from '@/features/scenario/ui/forms/CreateScenarioForm';
import { getValidationErrors } from '@/shared/api/http';
import { BaseModal } from '@/shared/ui/modals/BaseModal';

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
