import { FC, useEffect, useState } from 'react';

import { useShortMethodsQuery } from '@/entities/method';
import { INITIAL_METHODS } from '@/entities/method/model/InitialState';
import { getDefaultScenarioMethodSettings } from '@/entities/scenario/lib/Utils';
import { ScenarioMethodSettings } from '@/entities/scenario/types/ScenarioSettings';
import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { UpdateScenarioMethodSettingsForm } from '@/features/scenario/ui/forms/UpdateScenarioMethodSettingsForm';
import { BaseModal } from '@/shared/ui/modals/BaseModal';

type UpdateScenarioMethodSettingsModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  settings: ScenarioMethodSettings;
  setSettings: (settings: ScenarioMethodSettings) => void;
  scenarioId: number;
};

const UpdateScenarioMethodSettingsModal: FC<UpdateScenarioMethodSettingsModalProps> = ({
  modal,
  setModal,
  settings,
  setSettings,
  scenarioId
}) => {
  const service = useSelectedService();

  const [internalSettings, setInternalSettings] = useState<ScenarioMethodSettings>(getDefaultScenarioMethodSettings);

  useEffect(() => {
    if (modal) {
      setInternalSettings(settings);
    }
  }, [modal, settings]);

  const shortMethodsQuery = useShortMethodsQuery(
    { serviceId: service.id, scenarioId },
    { enabled: Boolean(scenarioId && modal) }
  );
  const methods = shortMethodsQuery.data?.methods ?? INITIAL_METHODS.shortMethods;

  const onClose = () => setModal(false);

  const onSetSettings = () => {
    setSettings(internalSettings);
    onClose();
  };

  return (
    <BaseModal
      title={'Update scenario method settings'}
      modal={modal}
      setModal={setModal}
      loading={shortMethodsQuery.isLoading}
      onConfirm={onSetSettings}
      confirmDisabled={internalSettings.method === ''}
    >
      <UpdateScenarioMethodSettingsForm
        methods={methods}
        settings={internalSettings}
        setSettings={setInternalSettings}
      />
    </BaseModal>
  );
};

export default UpdateScenarioMethodSettingsModal;
