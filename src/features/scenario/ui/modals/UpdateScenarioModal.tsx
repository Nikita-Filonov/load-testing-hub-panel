import { getValidationErrors } from '@/shared/api/http/HTTPClient';
import { useUpdateScenario } from '@/entities/scenario/api/scenarios-mutations';
import { useQuery } from '@tanstack/react-query';
import { scenariosApi } from '@/entities/scenario/api/scenarios-api';
import { INITIAL_SCENARIOS } from '@/entities/scenario/model/InitialState';
import { BaseModal } from '@/shared/ui/modals/BaseModal';
import { FC, useEffect, useState } from 'react';
import { CreateScenarioForm } from '@/features/scenario/ui/forms/CreateScenarioForm';
import { UpdateScenarioRequest } from '@/entities/scenario/types/Scenarios';
import { getDefaultUpdateScenarioRequest } from '@/entities/scenario/lib/Utils';

type UpdateScenarioModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  scenarioId: number;
};

const UpdateScenarioModal: FC<UpdateScenarioModalProps> = (props) => {
  const { modal, setModal, scenarioId } = props;
  const mutation = useUpdateScenario();
  const validationErrors = getValidationErrors(mutation.error);
  const [request, setRequest] = useState<UpdateScenarioRequest>(getDefaultUpdateScenarioRequest());

  const scenarioDetailsQuery = useQuery({ ...scenariosApi.getScenarioDetails(scenarioId), enabled: Boolean(modal) });
  const details = scenarioDetailsQuery.data?.details ?? INITIAL_SCENARIOS.scenarioDetails;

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
    mutation.mutate({ scenarioId, request }, { onSuccess: onClose });
  };

  return (
    <BaseModal
      title={'Update scenario'}
      modal={modal}
      setModal={setModal}
      loading={scenarioDetailsQuery.isFetching}
      confirmDisabled={!scenarioDetailsQuery.data}
      onCancel={onClose}
      onConfirm={onUpdate}
      confirmLoading={mutation.isPending}
    >
      <CreateScenarioForm request={request} setRequest={setRequest} validationErrors={validationErrors} />
    </BaseModal>
  );
};

export default UpdateScenarioModal;
