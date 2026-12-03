import { FC, Fragment, useState } from 'react';
import { BaseMenu } from '@/shared/ui/menus/base-menu';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { LoadTestResult } from '@/entities/result/types/load-test-results';
import { OpenTriggerPipelineMenuItem } from '@/features/result/ui/menu-items/load-tests-results/open-trigger-pipeline-menu-item';
import { OpenLoadTestsPipelineMenuItem } from '@/features/result/ui/menu-items/load-tests-results/open-load-tests-pipeline-menu-item';
import { ViewDetailsMenuItem } from '@/shared/ui/menu-items/view-details-menu-item';
import { DeleteMenuItem } from '@/shared/ui/menu-items/delete-menu-item';
import { DeleteLoadTestResultModal } from '@/features/result/ui/modals/load-tests-results/delete-load-test-result-modal';
import { CopyDetailsURLMenuItem } from '@/shared/ui/menu-items/copy-details-url-menu-item';
import { OpenTriggerJobMenuItem } from '@/features/result/ui/menu-items/load-tests-results/open-trigger-job-menu-item';
import { OpenLoadTestJobMenuItem } from '@/features/result/ui/menu-items/load-tests-results/open-load-test-job-menu-item';
import { useLoadTestResultsNavigation } from '@/entities/result/lib/hooks';
import { ViewScenarioDetailsMenuItem } from '@/shared/ui/menu-items/view-scenario-details-menu-item';
import { SetCommentMenuItem } from '@/shared/ui/menu-items/set-comment-menu-item';

type LoadTestResultViewMenuProps = {
  result: LoadTestResult;
  onSetComment: (result: LoadTestResult) => void;
  onScenarioDetails: (result: LoadTestResult) => void;
};

export const LoadTestResultViewMenu: FC<LoadTestResultViewMenuProps> = (props) => {
  const { result, onSetComment, onScenarioDetails } = props;
  const { getLoadTestResultDetailsURL, navigateResultDetails } = useLoadTestResultsNavigation();
  const [menu, setMenu] = useState<null | HTMLElement>(null);
  const [deleteLoadTestResultModal, setDeleteLoadTestResultModal] = useState(false);

  const onClose = () => setMenu(null);

  const onViewDetails = () => {
    onClose();
    navigateResultDetails(result.id);
  };

  const onCopyDetailsURL = async () => {
    onClose();
    await navigator.clipboard.writeText(getLoadTestResultDetailsURL(result.id));
  };

  const onViewScenario = () => {
    onClose();
    onScenarioDetails(result);
  };

  const onComment = () => {
    onClose();
    onSetComment(result);
  };

  const onDelete = () => {
    onClose();
    setDeleteLoadTestResultModal(true);
  };

  return (
    <Fragment>
      <BaseMenu menu={menu} setMenu={setMenu} icon={<MoreVertIcon fontSize={'small'} />} buttonSize={'small'}>
        <ViewDetailsMenuItem onDetails={onViewDetails} />
        <CopyDetailsURLMenuItem onCopy={onCopyDetailsURL} />
        <ViewScenarioDetailsMenuItem onDetails={onViewScenario} />
        <SetCommentMenuItem onComment={onComment} />
        <OpenTriggerJobMenuItem result={result} onClose={onClose} />
        <OpenLoadTestJobMenuItem result={result} onClose={onClose} />
        <OpenTriggerPipelineMenuItem result={result} onClose={onClose} />
        <OpenLoadTestsPipelineMenuItem result={result} onClose={onClose} />
        <DeleteMenuItem onDelete={onDelete} />
      </BaseMenu>
      <DeleteLoadTestResultModal
        modal={deleteLoadTestResultModal}
        setModal={setDeleteLoadTestResultModal}
        loadTestResultId={result.id}
      />
    </Fragment>
  );
};
