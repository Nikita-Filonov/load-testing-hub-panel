import { useState } from 'react';
import { BaseMenu } from '@/shared/ui/menus/BaseMenu';
import { ShortLoadTestResult } from '@/entities/result/types/LoadTestResults';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { OpenTriggerPipelineMenuItem } from '@/features/result/ui/menu-items/LoadTestsResults/OpenTriggerPipelineMenuItem';
import { OpenLoadTestsPipelineMenuItem } from '@/features/result/ui/menu-items/LoadTestsResults/OpenLoadTestsPipelineMenuItem';
import { ViewDetailsMenuItem } from '@/shared/ui/menu-items/ViewDetailsMenuItem';
import { OpenLoadTestJobMenuItem } from '@/features/result/ui/menu-items/LoadTestsResults/OpenLoadTestJobMenuItem';
import { OpenTriggerJobMenuItem } from '@/features/result/ui/menu-items/LoadTestsResults/OpenTriggerJobMenuItem';
import { useLoadTestResultsNavigation } from '@/entities/result/lib/Hooks';
import { ViewScenarioDetailsMenuItem } from '@/shared/ui/menu-items/ViewScenarioDetailsMenuItem';
import { CopyDetailsURLMenuItem } from '@/shared/ui/menu-items/CopyDetailsURLMenuItem';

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
