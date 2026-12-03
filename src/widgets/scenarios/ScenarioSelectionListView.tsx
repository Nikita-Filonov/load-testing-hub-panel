import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { useQuery } from '@tanstack/react-query';
import { scenariosApi } from '@/entities/scenario/api/scenarios-api';
import List from '@mui/material/List';
import { useDispatch } from 'react-redux';
import { FC, useMemo, useState } from 'react';
import { BoxView } from '@/shared/ui/views/BoxView';
import { Scenario } from '@/entities/scenario/types/Scenarios';
import { EmptyView } from '@/shared/ui/views/EmptyView';
import { ScenarioSelectionListItem } from '@/entities/scenario/ui/list-items/ScenarioSelectionListItem';
import { INITIAL_SCENARIOS } from '@/entities/scenario/model/InitialState';
import { setScenario } from '@/entities/scenario/model/Slice';
import { SearchTextField } from '@/shared/ui/text-fields/SearchTextField';

type Props = {
  onSelectScenarioCallback?: () => void;
};

const ScenarioSelectionListView: FC<Props> = ({ onSelectScenarioCallback }) => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const dispatch = useDispatch();

  const [search, setSearch] = useState('');

  const scenariosQuery = useQuery({
    ...scenariosApi.getScenarios({ serviceId: service.id }),
    enabled: Boolean(service.id)
  });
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
