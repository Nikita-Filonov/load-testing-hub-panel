import List from '@mui/material/List';
import { FC, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { useScenariosQuery } from '@/entities/scenario';
import { INITIAL_SCENARIOS } from '@/entities/scenario/model/InitialState';
import { setScenario } from '@/entities/scenario/model/Slice';
import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { Scenario } from '@/entities/scenario/types/Scenarios';
import { ScenarioSelectionListItem } from '@/entities/scenario/ui/list-items/ScenarioSelectionListItem';
import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { SearchTextField } from '@/shared/ui/text-fields/SearchTextField';
import { BoxView } from '@/shared/ui/views/BoxView';
import { EmptyView } from '@/shared/ui/views/EmptyView';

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
