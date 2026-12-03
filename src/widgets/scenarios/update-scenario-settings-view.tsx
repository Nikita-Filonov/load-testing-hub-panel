import { BoxView } from '@/shared/ui/views/box-view';
import { UpdateScenarioResultSettingsForm } from '@/features/scenario/ui/forms/update-scenario-result-settings-form';
import { FC, Fragment } from 'react';
import {
  ScenarioMethodSettings,
  ScenarioResultSettings,
  UpdateScenarioSettingsRequest
} from '@/entities/scenario/types/scenario-settings';
import { UpdateScenarioMethodSettingsView } from './update-scenario-method-settings-view';

type UpdateScenarioSettingsViewProps = {
  request: UpdateScenarioSettingsRequest;
  setRequest: (request: UpdateScenarioSettingsRequest) => void;
  scenarioId: number;
};

export const UpdateScenarioSettingsView: FC<UpdateScenarioSettingsViewProps> = (props) => {
  const { request, setRequest, scenarioId } = props;

  const onSetResultSettings = (resultSettings: ScenarioResultSettings) => {
    setRequest({ ...request, resultSettings });
  };

  const onSetMethodSettings = (methodsSettings: ScenarioMethodSettings[]) => {
    setRequest({ ...request, methodsSettings });
  };

  return (
    <Fragment>
      <BoxView title={'Aggregated'} containerSx={{ mt: 0 }}>
        <UpdateScenarioResultSettingsForm settings={request.resultSettings} setSettings={onSetResultSettings} />
      </BoxView>
      <UpdateScenarioMethodSettingsView
        scenarioId={scenarioId}
        methodsSettings={request.methodsSettings}
        setMethodsSettings={onSetMethodSettings}
      />
    </Fragment>
  );
};
