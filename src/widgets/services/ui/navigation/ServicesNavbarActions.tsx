import { Fragment, useState } from 'react';
import { AppSettingsModal } from '@/widgets/settings/ui/modals/AppSettingsModal';
import { AppInfoModal } from '@/widgets/app-info/AppInfoModal';
import { AppInfoButton } from '@/shared/ui/buttons/AppInfoButton';
import { ServiceSelectionPopover } from '@/widgets/services/ui/popovers/ServiceSelectionPopover';
import { ScenarioSelectionPopover } from '@/widgets/scenarios/ui/popovers/ScenarioSelectionPopover';
import { AppSettingsButton } from '@/shared/ui/buttons/AppSettingsButton';

export const ServicesNavbarActions = () => {
  const [appInfoModal, setAppInfoModal] = useState(false);
  const [appSettingsModal, setAppSettingsModal] = useState(false);

  const onAppInfo = () => setAppInfoModal(true);

  const onAppSettings = () => setAppSettingsModal(true);

  return (
    <Fragment>
      <ScenarioSelectionPopover />
      <ServiceSelectionPopover />
      <AppSettingsButton onAppSettings={onAppSettings} />
      <AppInfoButton onAppInfo={onAppInfo} />
      <AppInfoModal modal={appInfoModal} setModal={setAppInfoModal} />
      <AppSettingsModal modal={appSettingsModal} setModal={setAppSettingsModal} />
    </Fragment>
  );
};
