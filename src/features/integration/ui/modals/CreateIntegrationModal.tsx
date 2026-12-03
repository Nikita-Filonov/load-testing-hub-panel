import { getValidationErrors } from '@/shared/api/http/HTTPClient';
import { useCreateIntegration } from '@/entities/integration/api/integrations-mutations';
import { BaseModal } from '@/shared/ui/modals/BaseModal';
import { FC, useEffect, useState } from 'react';
import { CreateIntegrationRequest } from '@/entities/integration/types/Integrations';
import { getDefaultCreateIntegrationRequest } from '@/entities/integration/lib/Utils';
import { CreateIntegrationForm } from '@/features/integration/ui/forms/CreateIntegrationForm';

type CreateIntegrationModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  serviceId: number;
};

export const CreateIntegrationModal: FC<CreateIntegrationModalProps> = (props) => {
  const { modal, setModal, serviceId } = props;
  const mutation = useCreateIntegration();
  const validationErrors = getValidationErrors(mutation.error);
  const [request, setRequest] = useState<CreateIntegrationRequest>(getDefaultCreateIntegrationRequest());

  useEffect(() => {
    if (modal) {
      setRequest(getDefaultCreateIntegrationRequest());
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
      title={'Create integration'}
      modal={modal}
      setModal={setModal}
      onCancel={onClose}
      onConfirm={onCreate}
      confirmLoading={mutation.isPending}
    >
      <CreateIntegrationForm request={request} setRequest={setRequest} validationErrors={validationErrors} />
    </BaseModal>
  );
};
