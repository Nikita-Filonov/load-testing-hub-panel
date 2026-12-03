import { FC, useState } from 'react';
import { BaseMenu } from '@/shared/ui/menus/base-menu';
import { BaseMenuItem } from '@/shared/ui/menus/base-menu-item';
import AddLinkIcon from '@mui/icons-material/AddLink';
import { LoadTestResultDetails } from '@/entities/result/types/load-test-results';
import UndoIcon from '@mui/icons-material/Undo';
import { OpenTriggerPipelineMenuItem } from '@/features/result/ui/menu-items/load-tests-results/open-trigger-pipeline-menu-item';
import { OpenLoadTestsPipelineMenuItem } from '@/features/result/ui/menu-items/load-tests-results/open-load-tests-pipeline-menu-item';
import { OpenTriggerJobMenuItem } from '@/features/result/ui/menu-items/load-tests-results/open-trigger-job-menu-item';
import { OpenLoadTestJobMenuItem } from '@/features/result/ui/menu-items/load-tests-results/open-load-test-job-menu-item';
import { useLoadTestResultsNavigation } from '@/entities/result/lib/hooks';

type LoadTestsResultsTriggersMenuProps = {
  details: LoadTestResultDetails;
};

export const LoadTestsResultsTriggersMenu: FC<LoadTestsResultsTriggersMenuProps> = (props) => {
  const { details } = props;
  const { getLoadTestResultDetailsURL } = useLoadTestResultsNavigation();
  const [menu, setMenu] = useState<null | HTMLElement>(null);

  const onClose = () => setMenu(null);

  const onViewPreviousResult = () => {
    onClose();
    if (details.compare?.previousId) {
      window.open(getLoadTestResultDetailsURL(details.compare?.previousId), '_blank');
    }
  };

  return (
    <BaseMenu menu={menu} setMenu={setMenu} icon={<AddLinkIcon />}>
      <BaseMenuItem
        icon={<UndoIcon />}
        title={'View previous result'}
        onClick={onViewPreviousResult}
        disabled={!details.compare?.previousId}
      />
      <OpenTriggerJobMenuItem result={details} onClose={onClose} />
      <OpenLoadTestJobMenuItem result={details} onClose={onClose} />
      <OpenTriggerPipelineMenuItem result={details} onClose={onClose} />
      <OpenLoadTestsPipelineMenuItem result={details} onClose={onClose} />
    </BaseMenu>
  );
};
