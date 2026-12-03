import AddIcon from '@mui/icons-material/Add';
import List from '@mui/material/List';
import { useState } from 'react';

import { useScenariosQuery } from '@/entities/scenario';
import { INITIAL_SCENARIOS } from '@/entities/scenario/model/InitialState';
import { Scenario } from '@/entities/scenario/types/Scenarios';
import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { ScenarioListItem } from '@/features/scenario/ui/list-items/ScenarioListItem';
import { CreateScenarioModal } from '@/features/scenario/ui/modals/CreateScenarioModal';
import UpdateScenarioModal from '@/features/scenario/ui/modals/UpdateScenarioModal';
import { SearchTextField } from '@/shared/ui/text-fields/SearchTextField';
import { EmptyView } from '@/shared/ui/views/EmptyView';
import { QueryContent } from '@/shared/ui/views/QueryContent';
import { SettingsView } from '@/shared/ui/views/SettingsView';
import { ScenarioDetailsModal } from '@/widgets/scenarios/ui/modals/ScenarioDetailsModal';
import UpdateScenarioSettingsModal from '@/widgets/scenarios/ui/modals/UpdateScenarioSettingsModal';

const ScenariosListView = () => {
  const service = useSelectedService();

  const [search, setSearch] = useState('');
  const [scenario, setScenario] = useState<Scenario>(INITIAL_SCENARIOS.scenario);
  const [createScenarioModal, setCreateScenarioModal] = useState(false);
  const [updateScenarioModal, setUpdateScenarioModal] = useState(false);
  const [scenarioDetailsModal, setScenarioDetailsModal] = useState(false);
  const [scenarioSettingsModal, setScenarioSettingsModal] = useState(false);

  const scenariosQuery = useScenariosQuery({ serviceId: service.id }, { enabled: Boolean(service.id) });
  const onCreateScenario = () => setCreateScenarioModal(true);

  const onUpdateScenario = (scenario: Scenario) => {
    setScenario(scenario);
    setUpdateScenarioModal(true);
  };

  const onScenarioDetails = (scenario: Scenario) => {
    setScenario(scenario);
    setScenarioDetailsModal(true);
  };

  const onScenarioSettings = (scenario: Scenario) => {
    setScenario(scenario);
    setScenarioSettingsModal(true);
  };

  return (
    <SettingsView
      title={'Scenarios'}
      actions={[{ icon: <AddIcon />, onClick: onCreateScenario, disabled: !service.id }]}
    >
      <QueryContent query={scenariosQuery} label="scenarios">
        {({ scenarios }) => (
          <>
            {scenarios.length === 0 && (
              <EmptyView
                title={'There is no scenarios'}
                description={'To create a scenario, click on the plus sign in the upper right corner'}
              />
            )}
            {scenarios.length > 0 && (
              <SearchTextField
                sx={{ mb: 2, mt: 0 }}
                value={search}
                onChange={setSearch}
                placeholder={'Search by name'}
              />
            )}
            <List dense>
              {scenarios
                .filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
                .map((item) => (
                  <ScenarioListItem
                    key={item.id}
                    scenario={item}
                    onUpdateScenario={onUpdateScenario}
                    onScenarioDetails={onScenarioDetails}
                    onScenarioSettings={onScenarioSettings}
                  />
                ))}
            </List>
          </>
        )}
      </QueryContent>
      <CreateScenarioModal modal={createScenarioModal} setModal={setCreateScenarioModal} serviceId={service.id} />
      <UpdateScenarioModal modal={updateScenarioModal} setModal={setUpdateScenarioModal} scenarioId={scenario.id} />
      <ScenarioDetailsModal modal={scenarioDetailsModal} setModal={setScenarioDetailsModal} scenarioId={scenario.id} />

      <UpdateScenarioSettingsModal
        modal={scenarioSettingsModal}
        setModal={setScenarioSettingsModal}
        scenarioId={scenario.id}
      />
    </SettingsView>
  );
};

export default ScenariosListView;
