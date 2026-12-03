import { BaseToolbarView } from '@/shared/ui/toolbar/base-toolbar-view';
import { FC, Fragment, useState } from 'react';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import type { MethodsFilters } from '@/entities/method/types/methods';
import { MethodsFiltersModal } from '@/features/method/ui/modals/methods-filters-modal';
import { countNotNullValues } from '@/entities/preferences/lib/utils';

type MethodsToolbarViewProps = {
  filters: MethodsFilters;
  setFilters: (filters: MethodsFilters) => void;
};

export const MethodsToolbarView: FC<MethodsToolbarViewProps> = (props) => {
  const { filters, setFilters } = props;
  const [methodsFiltersModal, setMethodsFiltersModal] = useState(false);

  const onMethodsFiltersModal = () => setMethodsFiltersModal(true);

  return (
    <Fragment>
      <BaseToolbarView
        title={'Aggregated methods'}
        actions={[
          {
            icon: <FilterAltOutlinedIcon />,
            onClick: onMethodsFiltersModal,
            badgeContent: countNotNullValues(filters)
          }
        ]}
      />
      <MethodsFiltersModal
        modal={methodsFiltersModal}
        setModal={setMethodsFiltersModal}
        filters={filters}
        setFilters={setFilters}
      />
    </Fragment>
  );
};
