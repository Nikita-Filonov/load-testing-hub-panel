import { Fragment, useState } from 'react';
import { AppInfoModal } from '@/widgets/app-info/AppInfoModal';
import { AppSettingsModal } from '@/widgets/settings/ui/modals/AppSettingsModal';
import { AppInfoButton } from '@/shared/ui/buttons/AppInfoButton';
import { AppSettingsButton } from '@/shared/ui/buttons/AppSettingsButton';

export const MainNavbarActions = () => {
  const [appInfoModal, setAppInfoModal] = useState(false);
  const [appSettingsModal, setAppSettingsModal] = useState(false);

  const onAppInfo = () => setAppInfoModal(true);

  const onAppSettings = () => setAppSettingsModal(true);

  return (
    <Fragment>
      <AppSettingsButton onAppSettings={onAppSettings} />
      <AppInfoButton onAppInfo={onAppInfo} />
      <AppInfoModal modal={appInfoModal} setModal={setAppInfoModal} />
      <AppSettingsModal modal={appSettingsModal} setModal={setAppSettingsModal} />
    </Fragment>
  );
};
