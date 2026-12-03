import { FC, useEffect, useState } from 'react';

import { useServiceDetailsQuery, useUpdateService } from '@/entities/service';
import { getDefaultCreateServiceRequest } from '@/entities/service/lib/utils';
import { INITIAL_SERVICES } from '@/entities/service/model/initial-state';
import { UpdateServiceRequest } from '@/entities/service/types/services';
import { CreateServiceForm } from '@/features/service/ui/forms/create-service-form';
import { getValidationErrors } from '@/shared/api/http';
import { BaseModal } from '@/shared/ui/modals/base-modal';

type UpdateServiceModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  serviceId: number;
};

const UpdateServiceModal: FC<UpdateServiceModalProps> = (props) => {
  const { modal, setModal, serviceId } = props;
  const mutation = useUpdateService();
  const validationErrors = getValidationErrors(mutation.error);
  const [request, setRequest] = useState<UpdateServiceRequest>(getDefaultCreateServiceRequest());

  const serviceDetailsQuery = useServiceDetailsQuery(serviceId, { enabled: Boolean(modal) });
  const details = serviceDetailsQuery.data?.details ?? INITIAL_SERVICES.serviceDetails;

  useEffect(() => {
    if (modal) {
      setRequest(details);
    }
  }, [modal, details]);

  const onClose = () => {
    setModal(false);
    mutation.reset();
  };

  const onUpdate = () => {
    mutation.mutate({ serviceId, request }, { onSuccess: onClose });
  };

  return (
    <BaseModal
      title={'Update service'}
      modal={modal}
      setModal={setModal}
      onCancel={onClose}
      onConfirm={onUpdate}
      loading={serviceDetailsQuery.isFetching}
      confirmDisabled={!serviceDetailsQuery.data}
      confirmLoading={mutation.isPending}
    >
      <CreateServiceForm request={request} setRequest={setRequest} validationErrors={validationErrors} />
    </BaseModal>
  );
};

export default UpdateServiceModal;
