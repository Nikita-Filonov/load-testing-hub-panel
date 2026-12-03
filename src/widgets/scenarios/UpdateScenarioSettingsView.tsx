import { BoxView } from '@/shared/ui/views/BoxView';
import { UpdateScenarioResultSettingsForm } from '@/features/scenario/ui/forms/UpdateScenarioResultSettingsForm';
import { FC, Fragment } from 'react';
import {
  ScenarioMethodSettings,
  ScenarioResultSettings,
  UpdateScenarioSettingsRequest
} from '@/entities/scenario/types/ScenarioSettings';
import { UpdateScenarioMethodSettingsView } from './UpdateScenarioMethodSettingsView';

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
