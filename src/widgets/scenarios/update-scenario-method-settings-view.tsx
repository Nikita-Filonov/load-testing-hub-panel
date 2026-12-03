import { FC, useState } from 'react';
import { EmptyView } from '@/shared/ui/views/empty-view';
import { ScenarioMethodSettingsListItem } from '@/features/scenario/ui/list-items/scenario-method-settings-list-item';
import { ScenarioMethodSettings } from '@/entities/scenario/types/scenario-settings';
import UpdateScenarioMethodSettingsModal from '@/features/scenario/ui/modals/update-scenario-method-settings-modal';
import { BoxView } from '@/shared/ui/views/box-view';
import AddIcon from '@mui/icons-material/Add';
import { getDefaultScenarioMethodSettings } from '@/entities/scenario/lib/utils';

type UpdateScenarioMethodSettingsViewProps = {
  scenarioId: number;
  methodsSettings: ScenarioMethodSettings[];
  setMethodsSettings: (methodsSettings: ScenarioMethodSettings[]) => void;
};

export const UpdateScenarioMethodSettingsView: FC<UpdateScenarioMethodSettingsViewProps> = (props) => {
  const { scenarioId, methodsSettings, setMethodsSettings } = props;
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [updateScenarioMethodSettingsModal, setUpdateScenarioMethodSettingsModal] = useState(false);

  const onSetMethodSettings = (settings: ScenarioMethodSettings) => {
    const updatedMethodsSettings = [...methodsSettings];
    updatedMethodsSettings[selectedIndex] = settings;

    setMethodsSettings(updatedMethodsSettings);
  };

  const onDeleteMethodSettings = (index: number) => () => {
    const updatedMethodsSettings = [...methodsSettings];
    updatedMethodsSettings.splice(index, 1);

    setMethodsSettings(updatedMethodsSettings);
  };

  const onUpdateMethodSettings = (index: number) => () => {
    setSelectedIndex(index);
    setUpdateScenarioMethodSettingsModal(true);
  };

  const onNewMethodSettings = () => {
    const updatedMethodsSettings = [...methodsSettings, getDefaultScenarioMethodSettings()];
    setMethodsSettings(updatedMethodsSettings);
  };

  return (
    <BoxView title={'Methods'} actions={[{ icon: <AddIcon />, onClick: onNewMethodSettings }]}>
      {methodsSettings.length === 0 && (
        <EmptyView title={'There is no methods'} description={'Tap on add method button to add a new one'} />
      )}
      {methodsSettings.map((settings, index) => (
        <ScenarioMethodSettingsListItem
          key={index}
          settings={settings}
          onDeleteSettings={onDeleteMethodSettings(index)}
          onUpdateSettings={onUpdateMethodSettings(index)}
        />
      ))}

      <UpdateScenarioMethodSettingsModal
        modal={updateScenarioMethodSettingsModal}
        setModal={setUpdateScenarioMethodSettingsModal}
        settings={methodsSettings[selectedIndex]}
        setSettings={onSetMethodSettings}
        scenarioId={scenarioId}
      />
    </BoxView>
  );
};
