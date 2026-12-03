import { FC, Fragment, useState } from 'react';
import { BaseMenu } from '@/shared/ui/menus/base-menu';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Service } from '@/entities/service/types/services';
import { ViewDetailsMenuItem } from '@/shared/ui/menu-items/view-details-menu-item';
import { EditMenuItem } from '@/shared/ui/menu-items/edit-menu-item';
import { CopyIDMenuItem } from '@/shared/ui/menu-items/copy-id-menu-item';
import { DeleteMenuItem } from '@/shared/ui/menu-items/delete-menu-item';
import { DeleteServiceModal } from '@/features/service/ui/modals/delete-service-modal';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import LinkIcon from '@mui/icons-material/Link';
import { BaseMenuItem } from '@/shared/ui/menus/base-menu-item';
import { useLoadTestResultsNavigation } from '@/entities/result/lib/hooks';

type ServiceListItemMenuProps = {
  service: Service;
  onUpdateService: (service: Service) => void;
  onServiceDetails: (service: Service) => void;
};

export const ServiceListItemMenu: FC<ServiceListItemMenuProps> = (props) => {
  const { service, onUpdateService, onServiceDetails } = props;
  const { getResultsURL } = useLoadTestResultsNavigation();
  const [menu, setMenu] = useState<null | HTMLElement>(null);
  const [deleteServiceModal, setDeleteServiceModal] = useState(false);

  const onClose = () => setMenu(null);

  const onDetails = () => {
    onClose();
    onServiceDetails(service);
  };

  const onEdit = () => {
    onClose();
    onUpdateService(service);
  };

  const onDelete = () => {
    onClose();
    setDeleteServiceModal(true);
  };

  const onCopyIdentifier = async () => {
    onClose();
    await navigator.clipboard.writeText(`${service.id}`);
  };

  const onCopyResultsURL = async () => {
    onClose();
    await navigator.clipboard.writeText(getResultsURL(service.id));
  };

  const onOpenServiceURL = () => {
    onClose();
    window.open(service.url, '_blank');
  };

  return (
    <Fragment>
      <BaseMenu buttonLabel={`Actions for ${service.name}`} menu={menu} setMenu={setMenu} icon={<MoreVertIcon />}>
        <ViewDetailsMenuItem onDetails={onDetails} />
        <CopyIDMenuItem onCopy={onCopyIdentifier} />
        <BaseMenuItem icon={<ContentCopyIcon />} title={'Copy results URL'} onClick={onCopyResultsURL} />
        <BaseMenuItem icon={<LinkIcon />} title={'Open service URL'} onClick={onOpenServiceURL} />
        <EditMenuItem onEdit={onEdit} />
        <DeleteMenuItem onDelete={onDelete} />
      </BaseMenu>
      <DeleteServiceModal modal={deleteServiceModal} setModal={setDeleteServiceModal} serviceId={service.id} />
    </Fragment>
  );
};
