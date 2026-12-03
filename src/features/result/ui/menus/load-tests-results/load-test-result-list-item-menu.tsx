import { useState } from 'react';
import { BaseMenu } from '@/shared/ui/menus/base-menu';
import { ShortLoadTestResult } from '@/entities/result/types/load-test-results';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { OpenTriggerPipelineMenuItem } from '@/features/result/ui/menu-items/load-tests-results/open-trigger-pipeline-menu-item';
import { OpenLoadTestsPipelineMenuItem } from '@/features/result/ui/menu-items/load-tests-results/open-load-tests-pipeline-menu-item';
import { ViewDetailsMenuItem } from '@/shared/ui/menu-items/view-details-menu-item';
import { OpenLoadTestJobMenuItem } from '@/features/result/ui/menu-items/load-tests-results/open-load-test-job-menu-item';
import { OpenTriggerJobMenuItem } from '@/features/result/ui/menu-items/load-tests-results/open-trigger-job-menu-item';
import { useLoadTestResultsNavigation } from '@/entities/result/lib/hooks';
import { ViewScenarioDetailsMenuItem } from '@/shared/ui/menu-items/view-scenario-details-menu-item';
import { CopyDetailsURLMenuItem } from '@/shared/ui/menu-items/copy-details-url-menu-item';

type LoadTestResultListItemMenuProps<T extends ShortLoadTestResult> = {
  result: T;
  onScenarioDetails: (result: T) => void;
};

export const LoadTestResultListItemMenu = <T extends ShortLoadTestResult>(
  props: LoadTestResultListItemMenuProps<T>
) => {
  const { result, onScenarioDetails } = props;
  const { getLoadTestResultDetailsURL } = useLoadTestResultsNavigation();
  const [menu, setMenu] = useState<null | HTMLElement>(null);

  const onClose = () => setMenu(null);

  const onViewDetails = () => {
    onClose();
    window.open(getLoadTestResultDetailsURL(result.id), '_blank');
  };

  const onCopyDetailsURL = async () => {
    onClose();
    await navigator.clipboard.writeText(getLoadTestResultDetailsURL(result.id));
  };

  const onViewScenario = () => {
    onClose();
    onScenarioDetails(result);
  };

  return (
    <BaseMenu menu={menu} setMenu={setMenu} icon={<MoreVertIcon fontSize={'small'} />} buttonSize={'small'}>
      <ViewDetailsMenuItem onDetails={onViewDetails} />
      <CopyDetailsURLMenuItem onCopy={onCopyDetailsURL} />
      <ViewScenarioDetailsMenuItem onDetails={onViewScenario} />
      <OpenTriggerJobMenuItem result={result} onClose={onClose} />
      <OpenLoadTestJobMenuItem result={result} onClose={onClose} />
      <OpenTriggerPipelineMenuItem result={result} onClose={onClose} />
      <OpenLoadTestsPipelineMenuItem result={result} onClose={onClose} />
    </BaseMenu>
  );
};
