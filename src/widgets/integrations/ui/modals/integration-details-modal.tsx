import { FC } from 'react';
import { BaseModal } from '@/shared/ui/modals/base-modal';
import IntegrationView from '@/widgets/integrations/integration-view';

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
