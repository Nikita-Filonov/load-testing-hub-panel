import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { INITIAL_LOAD_TEST_RESULTS } from '@/entities/result/model/LoadTestResults/InitialState';
import { loadTestResultsApi } from '@/entities/result/api/load-test-results-api';
import { BaseToolbarView, ToolbarAction } from '@/shared/ui/toolbar/BaseToolbarView';
import { FC, Fragment, useState } from 'react';
import CommentOutlinedIcon from '@mui/icons-material/CommentOutlined';
import HandymanOutlinedIcon from '@mui/icons-material/HandymanOutlined';
import { ReduxState } from '@/entities/preferences/model/ReduxState';
import SetLoadTestResultCommentModal from '@/features/result/ui/modals/LoadTestsResults/SetLoadTestResultCommentModal';
import { ScenarioDetailsModal } from '@/widgets/scenarios/ui/modals/ScenarioDetailsModal';
import { LoadTestsResultsTriggersMenu } from '@/features/result/ui/menus/LoadTestsResults/LoadTestsResultsTriggersMenu';
import IntegrationsMenu from '@/features/integration/ui/menus/IntegrationsMenu';

type BaseLoadTestResultDetailsToolbarViewProps = {
  title: string;
  actions: ToolbarAction[];
};

const BaseLoadTestResultDetailsToolbarView: FC<BaseLoadTestResultDetailsToolbarViewProps> = (props) => {
  const { loadTestResultId } = useParams();
  const scenarioId = useSelector((state: ReduxState) => state.scenarios.scenario.id);
  const query = useQuery({
    ...loadTestResultsApi.getLoadTestResultDetails(Number(loadTestResultId), { scenarioId: scenarioId }),
    enabled: Boolean(loadTestResultId)
  });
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
