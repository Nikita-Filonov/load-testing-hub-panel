import { FC, useEffect, useState } from 'react';
import { MethodsFilters } from '@/entities/method/types/Methods';
import { BaseTextField } from '@/shared/ui/text-fields/BaseTextField';
import { FiltersModal } from '@/shared/ui/modals/FiltersModal';
import { BaseDateTimePicker } from '@/shared/ui/pickers/BaseDateTimePicker';
import { getDefaultMethodsFilters } from '@/entities/method/lib/Utils';
import { ProtocolTypeSelect } from '@/features/result/ui/selects/MethodResults/ProtocolTypeSelect';
import { ProtocolType } from '@/entities/result/types/MethodResults';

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
