import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import { FC, Fragment, PropsWithChildren, useState } from 'react';

import { RatioResultsTreeView } from '@/entities/result/ui/tree-view/ratio-results/ratio-results-tree-view';
import { useScenarioDetailsQuery } from '@/entities/scenario';
import { INITIAL_SCENARIOS } from '@/entities/scenario/model/initial-state';
import { ScenarioTagsLabelsView } from '@/entities/scenario/ui/labels/scenario-tags-labels-view';
import { ScenarioVersionLabel } from '@/entities/scenario/ui/labels/scenario-version-label';
import { BaseInfoRowView } from '@/shared/ui/views/base-info-row-view';
import { BoxView } from '@/shared/ui/views/box-view';
import { WidgetInfoRowsView } from '@/shared/ui/views/widget-info-rows-view';
import { WidgetView } from '@/shared/ui/views/widget-view';
import UpdateScenarioSettingsModal from '@/widgets/scenarios/ui/modals/update-scenario-settings-modal';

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
  const scenarioDetailsQuery = useScenarioDetailsQuery(scenarioId, { enabled: Boolean(scenarioId) });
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
