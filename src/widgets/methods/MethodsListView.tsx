import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { useQuery } from '@tanstack/react-query';
import { methodsApi } from '@/entities/method/api/methods-api';
import { INITIAL_METHODS } from '@/entities/method/model/InitialState';
import Box from '@mui/material/Box';
import { EmptyView } from '@/shared/ui/views/EmptyView';
import { useMemo, useState } from 'react';
import { ListView } from '@/shared/ui/views/ListView';
import { MethodView } from './MethodView';
import { MethodsToolbarView } from './MethodsToolbarView';
import type { MethodsFilters } from '@/entities/method/types/Methods';
import { SearchTextField } from '@/shared/ui/text-fields/SearchTextField';
import { getDefaultMethodsFilters } from '@/entities/method/lib/Utils';

const MethodsListView = () => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<MethodsFilters>(getDefaultMethodsFilters());

  const methodsQuery = useQuery({
    ...methodsApi.getMethods({ serviceId: service.id, scenarioId: scenario.id, ...filters }),
    enabled: Boolean(service.id)
  });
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
