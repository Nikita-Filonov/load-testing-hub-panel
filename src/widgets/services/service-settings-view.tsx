import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { SettingsView } from '@/shared/ui/views/settings-view';
import { useState } from 'react';
import ServiceDetailsView from './service-details-view';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import UpdateServiceModal from '@/features/service/ui/modals/update-service-modal';

const ServiceSettingsView = () => {
  const service = useSelectedService();

  const [updateServiceModal, setUpdateServiceModal] = useState(false);

  const onUpdateService = () => setUpdateServiceModal(true);

  return (
    <SettingsView
      title={`General ${service.name} settings`}
      actions={[{ icon: <EditOutlinedIcon />, onClick: onUpdateService }]}
    >
      <ServiceDetailsView serviceId={service.id} />
      <UpdateServiceModal modal={updateServiceModal} setModal={setUpdateServiceModal} serviceId={service.id} />
    </SettingsView>
  );
};

export default ServiceSettingsView;
