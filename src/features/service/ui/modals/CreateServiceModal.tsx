import { getValidationErrors } from '@/shared/api/http/HTTPClient';
import { useCreateService } from '@/entities/service/api/services-mutations';
import { BaseModal } from '@/shared/ui/modals/BaseModal';
import { FC, useEffect, useState } from 'react';
import { CreateServiceForm } from '@/features/service/ui/forms/CreateServiceForm';
import { CreateServiceRequest } from '@/entities/service/types/Services';
import { getDefaultCreateServiceRequest } from '@/entities/service/lib/Utils';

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
