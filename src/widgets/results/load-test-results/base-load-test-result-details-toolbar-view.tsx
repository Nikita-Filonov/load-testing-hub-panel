import CommentOutlinedIcon from '@mui/icons-material/CommentOutlined';
import HandymanOutlinedIcon from '@mui/icons-material/HandymanOutlined';
import { FC, Fragment, useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

import { ReduxState } from '@/entities/preferences/model/redux-state';
import { useLoadTestResultDetailsQuery } from '@/entities/result';
import { INITIAL_LOAD_TEST_RESULTS } from '@/entities/result/model/load-test-results/initial-state';
import IntegrationsMenu from '@/features/integration/ui/menus/integrations-menu';
import { LoadTestsResultsTriggersMenu } from '@/features/result/ui/menus/load-tests-results/load-tests-results-triggers-menu';
import SetLoadTestResultCommentModal from '@/features/result/ui/modals/load-tests-results/set-load-test-result-comment-modal';
import { BaseToolbarView, ToolbarAction } from '@/shared/ui/toolbar/base-toolbar-view';
import { ScenarioDetailsModal } from '@/widgets/scenarios/ui/modals/scenario-details-modal';

type BaseLoadTestResultDetailsToolbarViewProps = {
  title: string;
  actions: ToolbarAction[];
};

const BaseLoadTestResultDetailsToolbarView: FC<BaseLoadTestResultDetailsToolbarViewProps> = (props) => {
  const { loadTestResultId } = useParams();
  const scenarioId = useSelector((state: ReduxState) => state.scenarios.scenario.id);
  const query = useLoadTestResultDetailsQuery(
    Number(loadTestResultId),
    { scenarioId: scenarioId },
    { enabled: Boolean(loadTestResultId) }
  );
  const details = query.data?.details ?? INITIAL_LOAD_TEST_RESULTS.loadTestResultDetails;
  const { title, actions } = props;
  const [scenarioDetailsModal, setScenarioDetailsModal] = useState(false);
  const [loadTestResultCommentModal, setLoadTestResultCommentModal] = useState(false);

  const onScenarioDetails = () => setScenarioDetailsModal(true);

  const onLoadTestResultComment = () => setLoadTestResultCommentModal(true);

  return (
    <Fragment>
      <BaseToolbarView
        title={title}
        actions={[
          { icon: <CommentOutlinedIcon />, onClick: onLoadTestResultComment },
          { icon: <HandymanOutlinedIcon />, onClick: onScenarioDetails },
          {
            content: <IntegrationsMenu loadTestResultId={details.id} />
          },
          { content: <LoadTestsResultsTriggersMenu details={details} /> },
          ...actions
        ]}
      />

      <ScenarioDetailsModal
        modal={scenarioDetailsModal}
        setModal={setScenarioDetailsModal}
        scenarioId={details.scenario.id}
      />

      <SetLoadTestResultCommentModal
        modal={loadTestResultCommentModal}
        setModal={setLoadTestResultCommentModal}
        loadTestResultId={details.id}
      />
    </Fragment>
  );
};

export default BaseLoadTestResultDetailsToolbarView;
