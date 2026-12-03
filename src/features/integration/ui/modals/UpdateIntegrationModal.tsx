import { getValidationErrors } from '@/shared/api/http/HTTPClient';
import { useUpdateIntegration } from '@/entities/integration/api/integrations-mutations';
import { useQuery } from '@tanstack/react-query';
import { integrationsApi } from '@/entities/integration/api/integrations-api';
import { INITIAL_INTEGRATIONS } from '@/entities/integration/model/InitialState';
import { BaseModal } from '@/shared/ui/modals/BaseModal';
import { FC, useEffect, useState } from 'react';
import { UpdateIntegrationRequest } from '@/entities/integration/types/Integrations';
import { getDefaultUpdateIntegrationRequest } from '@/entities/integration/lib/Utils';
import { CreateIntegrationForm } from '@/features/integration/ui/forms/CreateIntegrationForm';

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

  const integrationQuery = useQuery({ ...integrationsApi.getIntegration(integrationId), enabled: Boolean(modal) });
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
