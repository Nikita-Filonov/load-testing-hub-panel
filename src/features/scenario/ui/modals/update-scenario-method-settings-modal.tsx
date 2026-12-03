import { FC, useEffect, useState } from 'react';

import { useShortMethodsQuery } from '@/entities/method';
import { INITIAL_METHODS } from '@/entities/method/model/initial-state';
import { getDefaultScenarioMethodSettings } from '@/entities/scenario/lib/utils';
import { ScenarioMethodSettings } from '@/entities/scenario/types/scenario-settings';
import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { UpdateScenarioMethodSettingsForm } from '@/features/scenario/ui/forms/update-scenario-method-settings-form';
import { BaseModal } from '@/shared/ui/modals/base-modal';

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
