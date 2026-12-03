import Box from '@mui/material/Box';
import { useMemo, useState } from 'react';

import { useMethodsQuery } from '@/entities/method';
import { getDefaultMethodsFilters } from '@/entities/method/lib/utils';
import { INITIAL_METHODS } from '@/entities/method/model/initial-state';
import type { MethodsFilters } from '@/entities/method/types/methods';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { SearchTextField } from '@/shared/ui/text-fields/search-text-field';
import { EmptyView } from '@/shared/ui/views/empty-view';
import { ListView } from '@/shared/ui/views/list-view';

import { MethodsToolbarView } from './methods-toolbar-view';
import { MethodView } from './method-view';

const MethodsListView = () => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<MethodsFilters>(getDefaultMethodsFilters());

  const methodsQuery = useMethodsQuery(
    { serviceId: service.id, scenarioId: scenario.id, ...filters },
    { enabled: Boolean(service.id) }
  );
  const methods = methodsQuery.data?.methods ?? INITIAL_METHODS.methods;

  const filteredMethods = useMemo(
    () => methods.filter((method) => method.method.toLowerCase().includes(search.toLowerCase())),
    [search, methods]
  );

  return (
    <Box>
      <MethodsToolbarView filters={filters} setFilters={setFilters} />
      {methods.length === 0 && !methodsQuery.isFetching && (
        <EmptyView
          containerSx={{ mt: 6 }}
          title={'There is no methods'}
          description={'Methods results will be aggregated after uploading load tests result'}
        />
      )}
      {methods.length > 0 && !methodsQuery.isFetching && (
        <SearchTextField value={search} onChange={setSearch} placeholder={'Search by method'} />
      )}
      <ListView loading={methodsQuery.isFetching}>
        {filteredMethods.map((method, index) => (
          <MethodView key={index} method={method} />
        ))}
      </ListView>
    </Box>
  );
};

export default MethodsListView;
