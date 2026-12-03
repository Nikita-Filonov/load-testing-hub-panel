import { FC, Fragment, useState } from 'react';
import { BaseMenu } from '@/shared/ui/menus/BaseMenu';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { LoadTestResult } from '@/entities/result/types/LoadTestResults';
import { OpenTriggerPipelineMenuItem } from '@/features/result/ui/menu-items/LoadTestsResults/OpenTriggerPipelineMenuItem';
import { OpenLoadTestsPipelineMenuItem } from '@/features/result/ui/menu-items/LoadTestsResults/OpenLoadTestsPipelineMenuItem';
import { ViewDetailsMenuItem } from '@/shared/ui/menu-items/ViewDetailsMenuItem';
import { DeleteMenuItem } from '@/shared/ui/menu-items/DeleteMenuItem';
import { DeleteLoadTestResultModal } from '@/features/result/ui/modals/LoadTestsResults/DeleteLoadTestResultModal';
import { CopyDetailsURLMenuItem } from '@/shared/ui/menu-items/CopyDetailsURLMenuItem';
import { OpenTriggerJobMenuItem } from '@/features/result/ui/menu-items/LoadTestsResults/OpenTriggerJobMenuItem';
import { OpenLoadTestJobMenuItem } from '@/features/result/ui/menu-items/LoadTestsResults/OpenLoadTestJobMenuItem';
import { useLoadTestResultsNavigation } from '@/entities/result/lib/Hooks';
import { ViewScenarioDetailsMenuItem } from '@/shared/ui/menu-items/ViewScenarioDetailsMenuItem';
import { SetCommentMenuItem } from '@/shared/ui/menu-items/SetCommentMenuItem';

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
