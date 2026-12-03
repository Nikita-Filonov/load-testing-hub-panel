import { useQuery } from '@tanstack/react-query';
import { scenariosApi } from '@/entities/scenario/api/scenarios-api';
import { INITIAL_SCENARIOS } from '@/entities/scenario/model/InitialState';
import { WidgetInfoRowsView } from '@/shared/ui/views/WidgetInfoRowsView';
import { BaseInfoRowView } from '@/shared/ui/views/BaseInfoRowView';
import { FC, Fragment, PropsWithChildren, useState } from 'react';
import { RatioResultsTreeView } from '@/entities/result/ui/tree-view/RatioResults/RatioResultsTreeView';
import { BoxView } from '@/shared/ui/views/BoxView';
import { ScenarioTagsLabelsView } from '@/entities/scenario/ui/labels/ScenarioTagsLabelsView';
import { ScenarioVersionLabel } from '@/entities/scenario/ui/labels/ScenarioVersionLabel';
import { WidgetView } from '@/shared/ui/views/WidgetView';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import UpdateScenarioSettingsModal from '@/widgets/scenarios/ui/modals/UpdateScenarioSettingsModal';

type ScenarioDetailsViewProps = {
  widget?: boolean;
  scenarioId: number;
};

type ContainerProps = {
  widget?: boolean;
  loading: boolean;
  scenarioId: number;
} & PropsWithChildren;

const Container: FC<ContainerProps> = ({ widget, loading, children, scenarioId }) => {
  const [scenarioSettingsModal, setScenarioSettingsModal] = useState(false);

  const onScenarioSettings = () => setScenarioSettingsModal(true);

  return (
    <Fragment>
      {widget ? (
        <WidgetView
          sx={{ mt: 3 }}
          title={'Scenario details'}
          loading={loading}
          actions={[{ icon: <SettingsOutlinedIcon fontSize={'small'} />, onClick: onScenarioSettings }]}
          allowClose
        >
          {children}
        </WidgetView>
      ) : (
        <BoxView loading={loading} containerSx={{ mt: 0 }}>
          {children}
        </BoxView>
      )}

      <UpdateScenarioSettingsModal
        modal={scenarioSettingsModal}
        setModal={setScenarioSettingsModal}
        scenarioId={scenarioId}
      />
    </Fragment>
  );
};

const ScenarioDetailsView: FC<ScenarioDetailsViewProps> = ({ widget, scenarioId }) => {
  const scenarioDetailsQuery = useQuery({
    ...scenariosApi.getScenarioDetails(scenarioId),
    enabled: Boolean(scenarioId)
  });
  const details = scenarioDetailsQuery.data?.details ?? INITIAL_SCENARIOS.scenarioDetails;

  return (
    <Container widget={widget} loading={scenarioDetailsQuery.isFetching} scenarioId={scenarioId}>
      <WidgetInfoRowsView containerSx={widget ? {} : { mt: 0 }}>
        <BaseInfoRowView name={'ID'} value={details.id} />
        <BaseInfoRowView name={'Name'} value={details.name} />
        <BaseInfoRowView name={'File'} value={details.file} />
        <BaseInfoRowView name={'Tags'} component={<ScenarioTagsLabelsView tags={details.tags} />} />
        <BaseInfoRowView name={'Version'} component={<ScenarioVersionLabel version={details.version} />} />
        <BaseInfoRowView name={'Number of users'} value={details.numberOfUsers} />
        <BaseInfoRowView name={'Runtime duration'} value={details.runtimeDuration} />
      </WidgetInfoRowsView>
      {details.ratioTotal.length > 0 && <RatioResultsTreeView title={'Total ratio'} results={details.ratioTotal} />}
      {details.ratioPerClass.length > 0 && (
        <RatioResultsTreeView title={'Ratio per class'} results={details.ratioPerClass} />
      )}
    </Container>
  );
};

export default ScenarioDetailsView;
