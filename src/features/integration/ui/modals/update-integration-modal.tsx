import { FC, useEffect, useState } from 'react';

import { useIntegrationQuery, useUpdateIntegration } from '@/entities/integration';
import { getDefaultUpdateIntegrationRequest } from '@/entities/integration/lib/utils';
import { INITIAL_INTEGRATIONS } from '@/entities/integration/model/initial-state';
import { UpdateIntegrationRequest } from '@/entities/integration/types/integrations';
import { CreateIntegrationForm } from '@/features/integration/ui/forms/create-integration-form';
import { getValidationErrors } from '@/shared/api/http';
import { BaseModal } from '@/shared/ui/modals/base-modal';

type UpdateIntegrationModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  integrationId: number;
};

const UpdateIntegrationModal: FC<UpdateIntegrationModalProps> = (props) => {
  const { modal, setModal, integrationId } = props;
  const mutation = useUpdateIntegration();
  const validationErrors = getValidationErrors(mutation.error);
  const [request, setRequest] = useState<UpdateIntegrationRequest>(getDefaultUpdateIntegrationRequest());

  const integrationQuery = useIntegrationQuery(integrationId, { enabled: Boolean(modal) });
  const integration = integrationQuery.data?.integration ?? INITIAL_INTEGRATIONS.integration;

  useEffect(() => {
    if (modal) {
      setRequest(integration);
    }
  }, [modal, integration]);

  const onClose = () => {
    setModal(false);
    mutation.reset();
  };

  const onUpdate = () => {
    mutation.mutate({ integrationId, request }, { onSuccess: onClose });
  };

  return (
    <BaseModal
      title={'Update integration'}
      modal={modal}
      setModal={setModal}
      loading={integrationQuery.isFetching}
      confirmDisabled={!integrationQuery.data}
      onCancel={onClose}
      onConfirm={onUpdate}
      confirmLoading={mutation.isPending}
    >
      <CreateIntegrationForm request={request} setRequest={setRequest} validationErrors={validationErrors} />
    </BaseModal>
  );
};

export default UpdateIntegrationModal;
