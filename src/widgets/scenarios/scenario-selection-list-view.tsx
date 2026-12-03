import List from '@mui/material/List';
import { FC, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { useScenariosQuery } from '@/entities/scenario';
import { INITIAL_SCENARIOS } from '@/entities/scenario/model/initial-state';
import { setScenario } from '@/entities/scenario/model/slice';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { Scenario } from '@/entities/scenario/types/scenarios';
import { ScenarioSelectionListItem } from '@/entities/scenario/ui/list-items/scenario-selection-list-item';
import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { SearchTextField } from '@/shared/ui/text-fields/search-text-field';
import { BoxView } from '@/shared/ui/views/box-view';
import { EmptyView } from '@/shared/ui/views/empty-view';

type Props = {
  onSelectScenarioCallback?: () => void;
};

const ScenarioSelectionListView: FC<Props> = ({ onSelectScenarioCallback }) => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const dispatch = useDispatch();

  const [search, setSearch] = useState('');

  const scenariosQuery = useScenariosQuery({ serviceId: service.id }, { enabled: Boolean(service.id) });
  const scenarios = scenariosQuery.data?.scenarios ?? INITIAL_SCENARIOS.scenarios;

  const filteredScenarios = useMemo(
    () => scenarios.filter((scenario) => scenario.name.toLowerCase().includes(search.toLowerCase())),
    [search, scenarios]
  );

  const onSelectScenario = (scenario: Scenario | null) => {
    dispatch(setScenario(scenario ? scenario : INITIAL_SCENARIOS.scenario));

    if (onSelectScenarioCallback) {
      onSelectScenarioCallback();
    }
  };

  return (
    <BoxView title={'Scenarios'} loading={scenariosQuery.isFetching} containerSx={{ mt: 0 }}>
      {scenarios.length === 0 && !scenariosQuery.isFetching && (
        <EmptyView
          title={'There is no scenarios'}
          description={'Scenarios will be displayed here when some results will be uploaded to system'}
        />
      )}
      {scenarios.length > 0 && !scenariosQuery.isFetching && (
        <SearchTextField sx={{ mb: 2 }} value={search} onChange={setSearch} placeholder={'Search by name'} />
      )}
      <List dense>
        {filteredScenarios.map((item) => (
          <ScenarioSelectionListItem
            key={item.id}
            scenario={item}
            selected={item.id == scenario.id}
            onSelectScenario={onSelectScenario}
          />
        ))}
      </List>
    </BoxView>
  );
};

export default ScenarioSelectionListView;
