import { FC, Fragment, useState } from 'react';
import { BaseMenu } from '@/shared/ui/menus/base-menu';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { ViewDetailsMenuItem } from '@/shared/ui/menu-items/view-details-menu-item';
import { EditMenuItem } from '@/shared/ui/menu-items/edit-menu-item';
import { DeleteMenuItem } from '@/shared/ui/menu-items/delete-menu-item';
import { Integration } from '@/entities/integration/types/integrations';
import { DeleteIntegrationModal } from '@/features/integration/ui/modals/delete-integration-modal';

type IntegrationListItemMenuProps = {
  integration: Integration;
  onUpdateIntegration: (integration: Integration) => void;
  onIntegrationDetails: (integration: Integration) => void;
};

export const IntegrationListItemMenu: FC<IntegrationListItemMenuProps> = (props) => {
  const { integration, onUpdateIntegration, onIntegrationDetails } = props;
  const [menu, setMenu] = useState<null | HTMLElement>(null);
  const [deleteIntegrationModal, setDeleteIntegrationModal] = useState(false);

  const onClose = () => setMenu(null);

  const onDetails = () => {
    onClose();
    onIntegrationDetails(integration);
  };

  const onEdit = () => {
    onClose();
    onUpdateIntegration(integration);
  };

  const onDelete = () => {
    onClose();
    setDeleteIntegrationModal(true);
  };

  return (
    <Fragment>
      <BaseMenu menu={menu} setMenu={setMenu} icon={<MoreVertIcon />}>
        <ViewDetailsMenuItem onDetails={onDetails} />
        <EditMenuItem onEdit={onEdit} />
        <DeleteMenuItem onDelete={onDelete} />
      </BaseMenu>
      <DeleteIntegrationModal
        modal={deleteIntegrationModal}
        setModal={setDeleteIntegrationModal}
        integrationId={integration.id}
      />
    </Fragment>
  );
};
