import { FC, useEffect, useState } from 'react';

import { useCreateIntegration } from '@/entities/integration';
import { getDefaultCreateIntegrationRequest } from '@/entities/integration/lib/utils';
import { CreateIntegrationRequest } from '@/entities/integration/types/integrations';
import { CreateIntegrationForm } from '@/features/integration/ui/forms/create-integration-form';
import { getValidationErrors } from '@/shared/api/http';
import { BaseModal } from '@/shared/ui/modals/base-modal';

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
