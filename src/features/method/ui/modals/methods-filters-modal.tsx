import { FC, useEffect, useState } from 'react';
import { MethodsFilters } from '@/entities/method/types/methods';
import { BaseTextField } from '@/shared/ui/text-fields/base-text-field';
import { FiltersModal } from '@/shared/ui/modals/filters-modal';
import { BaseDateTimePicker } from '@/shared/ui/pickers/base-date-time-picker';
import { getDefaultMethodsFilters } from '@/entities/method/lib/utils';
import { ProtocolTypeSelect } from '@/features/result/ui/selects/method-results/protocol-type-select';
import { ProtocolType } from '@/entities/result/types/method-results';

type MethodsFiltersModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  filters: MethodsFilters;
  setFilters: (filters: MethodsFilters) => void;
};

export const MethodsFiltersModal: FC<MethodsFiltersModalProps> = (props) => {
  const { modal, setModal, filters: externalFilters, setFilters: setExternalFilters } = props;
  const [filters, setFilters] = useState<MethodsFilters>(externalFilters);

  useEffect(() => {
    if (modal) {
      setFilters(externalFilters);
    }
  }, [modal, externalFilters]);

  const onClose = () => setModal(false);

  const onMethod = (method: string) => setFilters({ ...filters, method });

  const onProtocol = (protocol: ProtocolType | null) => setFilters({ ...filters, protocol });

  const onStartDatetime = (startDatetime: string | null) => startDatetime && setFilters({ ...filters, startDatetime });

  const onEndDatetime = (endDatetime: string | null) => endDatetime && setFilters({ ...filters, endDatetime });

  const onConfirm = () => {
    onClose();
    setExternalFilters(filters);
  };

  const onResetFilters = () => {
    onClose();
    setExternalFilters(getDefaultMethodsFilters());
  };

  return (
    <FiltersModal
      title={'Methods filters'}
      modal={modal}
      setModal={setModal}
      onConfirm={onConfirm}
      onResetFilters={onResetFilters}
    >
      <BaseTextField sx={{ mt: 0 }} label={'Method'} value={filters.method || ''} onChange={onMethod} />
      <ProtocolTypeSelect protocol={filters.protocol} onSelectProtocol={onProtocol} />
      <BaseDateTimePicker
        sx={{ mt: 3 }}
        label={'Start datetime'}
        value={filters.startDatetime}
        onChange={onStartDatetime}
      />
      <BaseDateTimePicker sx={{ mt: 3 }} label={'End datetime'} value={filters.endDatetime} onChange={onEndDatetime} />
    </FiltersModal>
  );
};
