import { Fragment, useState } from 'react';
import { AppSettingsModal } from '@/widgets/settings/ui/modals/app-settings-modal';
import { AppInfoModal } from '@/widgets/app-info/app-info-modal';
import { AppInfoButton } from '@/shared/ui/buttons/app-info-button';
import { ServiceSelectionPopover } from '@/widgets/services/ui/popovers/service-selection-popover';
import { ScenarioSelectionPopover } from '@/widgets/scenarios/ui/popovers/scenario-selection-popover';
import { AppSettingsButton } from '@/shared/ui/buttons/app-settings-button';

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
