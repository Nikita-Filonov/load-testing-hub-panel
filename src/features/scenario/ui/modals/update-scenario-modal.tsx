import { FC, useEffect, useState } from 'react';

import { useScenarioDetailsQuery, useUpdateScenario } from '@/entities/scenario';
import { getDefaultUpdateScenarioRequest } from '@/entities/scenario/lib/utils';
import { INITIAL_SCENARIOS } from '@/entities/scenario/model/initial-state';
import { UpdateScenarioRequest } from '@/entities/scenario/types/scenarios';
import { CreateScenarioForm } from '@/features/scenario/ui/forms/create-scenario-form';
import { getValidationErrors } from '@/shared/api/http';
import { BaseModal } from '@/shared/ui/modals/base-modal';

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

  const scenarioDetailsQuery = useScenarioDetailsQuery(scenarioId, { enabled: Boolean(modal) });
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
