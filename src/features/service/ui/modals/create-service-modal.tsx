import { FC, useEffect, useState } from 'react';

import { useCreateService } from '@/entities/service';
import { getDefaultCreateServiceRequest } from '@/entities/service/lib/utils';
import { CreateServiceRequest } from '@/entities/service/types/services';
import { CreateServiceForm } from '@/features/service/ui/forms/create-service-form';
import { getValidationErrors } from '@/shared/api/http';
import { BaseModal } from '@/shared/ui/modals/base-modal';

type CreateServiceModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
};

export const CreateServiceModal: FC<CreateServiceModalProps> = ({ modal, setModal }) => {
  const mutation = useCreateService();
  const validationErrors = getValidationErrors(mutation.error);
  const [request, setRequest] = useState<CreateServiceRequest>(getDefaultCreateServiceRequest());

  useEffect(() => {
    if (modal) {
      setRequest(getDefaultCreateServiceRequest());
    }
  }, [modal]);

  const onClose = () => {
    setModal(false);
    mutation.reset();
  };

  const onCreate = () => {
    mutation.mutate(request, { onSuccess: onClose });
  };

  return (
    <BaseModal
      title={'Create service'}
      modal={modal}
      setModal={setModal}
      onCancel={onClose}
      onConfirm={onCreate}
      confirmLoading={mutation.isPending}
    >
      <CreateServiceForm request={request} setRequest={setRequest} validationErrors={validationErrors} />
    </BaseModal>
  );
};
