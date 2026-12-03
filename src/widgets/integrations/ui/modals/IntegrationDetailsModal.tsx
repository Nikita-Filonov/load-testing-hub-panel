import { FC } from 'react';
import { BaseModal } from '@/shared/ui/modals/BaseModal';
import IntegrationView from '@/widgets/integrations/IntegrationView';

type IntegrationDetailsModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  integrationId: number;
};

export const IntegrationDetailsModal: FC<IntegrationDetailsModalProps> = (props) => {
  const { modal, setModal, integrationId } = props;

  return (
    <BaseModal title={'Integration details'} modal={modal} setModal={setModal}>
      <IntegrationView integrationId={integrationId} />
    </BaseModal>
  );
};
