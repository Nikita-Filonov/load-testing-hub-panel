import { FC } from 'react';
import { ProtocolType } from '@/entities/result/types/method-results';
import { BaseSelect } from '@/shared/ui/selects/base-select';

type Props = {
  protocol: ProtocolType | null;
  onSelectProtocol: (protocol: ProtocolType | null) => void;
};

export const ProtocolTypeSelect: FC<Props> = (props) => {
  const { protocol, onSelectProtocol } = props;

  const onSelect = (protocol: ProtocolType | null) => onSelectProtocol(protocol);

  return (
    <BaseSelect
      sx={{ mt: 3 }}
      label={'Protocol'}
      value={protocol}
      onSelect={onSelect}
      isNullable={true}
      options={[
        { value: ProtocolType.HTTP, title: 'HTTP' },
        { value: ProtocolType.GRPC, title: 'gRPC' },
        { value: ProtocolType.KAFKA, title: 'Kafka' }
      ]}
    />
  );
};
