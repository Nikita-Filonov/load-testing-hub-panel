import { Alert } from '@mui/material';
import { useState } from 'react';

import { useScenarioSettingsQuery, useUpdateScenarioSettings } from '@/entities/scenario';
import type { UpdateScenarioSettingsRequest } from '@/entities/scenario/types/scenario-settings';
import { BaseModal } from '@/shared/ui/modals/base-modal';
import { QueryContent } from '@/shared/ui/views/query-content';
import { UpdateScenarioSettingsView } from '@/widgets/scenarios/update-scenario-settings-view';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  scenarioId: number;
};

function ScenarioSettingsDialog({ setModal, scenarioId }: Omit<Props, 'modal'>) {
  const query = useScenarioSettingsQuery(scenarioId);
  const mutation = useUpdateScenarioSettings();
  const [draft, setDraft] = useState<UpdateScenarioSettingsRequest>();
  const request = draft ?? query.data?.settings;

  function save() {
    if (!request || mutation.isPending) return;
    mutation.mutate({ scenarioId, request }, { onSuccess: () => setModal(false) });
  }

  return (
    <BaseModal
      modal
      setModal={setModal}
      title="Scenario settings"
      onConfirm={save}
      confirmDisabled={!request}
      confirmLoading={mutation.isPending}
    >
      {mutation.isError && <Alert severity="error">Could not save scenario settings.</Alert>}
      <QueryContent query={query} label="scenario settings">
        {({ settings }) => (
          <UpdateScenarioSettingsView request={draft ?? settings} setRequest={setDraft} scenarioId={scenarioId} />
        )}
      </QueryContent>
    </BaseModal>
  );
}

export default function UpdateScenarioSettingsModal({ modal, scenarioId, setModal }: Props) {
  return modal ? <ScenarioSettingsDialog key={scenarioId} scenarioId={scenarioId} setModal={setModal} /> : null;
}
