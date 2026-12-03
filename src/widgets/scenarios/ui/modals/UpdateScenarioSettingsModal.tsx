import { useUpdateScenarioSettings } from '@/entities/scenario/api/scenario-settings-mutations';
import { useQuery } from '@tanstack/react-query';
import { scenarioSettingsApi } from '@/entities/scenario/api/scenario-settings-api';
import { INITIAL_SCENARIOS } from '@/entities/scenario/model/InitialState';
import { FC, useEffect, useState } from 'react';
import { BaseModal } from '@/shared/ui/modals/BaseModal';
import { UpdateScenarioSettingsRequest } from '@/entities/scenario/types/ScenarioSettings';
import { UpdateScenarioSettingsView } from '@/widgets/scenarios/UpdateScenarioSettingsView';
import { getDefaultUpdateScenarioSettingsRequest } from '@/entities/scenario/lib/Utils';

type UpdateScenarioSettingsModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  scenarioId: number;
};

const UpdateScenarioSettingsModal: FC<UpdateScenarioSettingsModalProps> = (props) => {
  const { modal, setModal, scenarioId } = props;
  const mutation = useUpdateScenarioSettings();
  const [request, setRequest] = useState<UpdateScenarioSettingsRequest>(getDefaultUpdateScenarioSettingsRequest());

  const scenarioSettingsQuery = useQuery({
    ...scenarioSettingsApi.getScenarioSettings(scenarioId),
    enabled: Boolean(scenarioId && modal)
  });
  const settings = scenarioSettingsQuery.data?.settings ?? INITIAL_SCENARIOS.scenarioSettings;

  useEffect(() => {
    if (modal) {
      setRequest(settings);
    }
  }, [modal, settings]);

  const onClose = () => setModal(false);

  const onUpdate = () => {
    mutation.mutate({ scenarioId, request }, { onSuccess: onClose });
  };

  return (
    <BaseModal
      loading={scenarioSettingsQuery.isFetching}
      title={'Scenario settings'}
      modal={modal}
      setModal={setModal}
      onConfirm={onUpdate}
      confirmLoading={mutation.isPending}
    >
      <UpdateScenarioSettingsView request={request} setRequest={setRequest} scenarioId={scenarioId} />
    </BaseModal>
  );
};

export default UpdateScenarioSettingsModal;
