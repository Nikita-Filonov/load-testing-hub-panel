import { Fragment, useState } from 'react';
import { AppInfoModal } from '@/widgets/app-info/app-info-modal';
import { AppSettingsModal } from '@/widgets/settings/ui/modals/app-settings-modal';
import { AppInfoButton } from '@/shared/ui/buttons/app-info-button';
import { AppSettingsButton } from '@/shared/ui/buttons/app-settings-button';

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
