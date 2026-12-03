import { FC } from 'react';
import { BaseSelect } from '@/shared/ui/selects/base-select';
import { IntegrationEnvironmentType } from '@/entities/integration/types/integrations';

type IntegrationEnvironmentTypeProps = {
  type: IntegrationEnvironmentType;
  onSelectType: (type: IntegrationEnvironmentType) => void;
};

export const IntegrationEnvironmentTypeSelect: FC<IntegrationEnvironmentTypeProps> = (props) => {
  const { type, onSelectType } = props;

  const onSelect = (type: IntegrationEnvironmentType | null) => type && onSelectType(type);

  return (
    <BaseSelect
      sx={{ mt: 3 }}
      label={'Environment type'}
      value={type}
      onSelect={onSelect}
      options={[
        { value: IntegrationEnvironmentType.Internal, title: 'Internal' },
        { value: IntegrationEnvironmentType.Production, title: 'Production' }
      ]}
    />
  );
};
