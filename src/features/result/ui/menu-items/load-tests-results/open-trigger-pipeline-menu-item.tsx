import { BaseMenuItem } from '@/shared/ui/menus/base-menu-item';
import { FC } from 'react';
import CloudSyncOutlinedIcon from '@mui/icons-material/CloudSyncOutlined';
import { ShortLoadTestResult } from '@/entities/result/types/load-test-results';

type OpenTriggerPipelineMenuItemProps = {
  result: ShortLoadTestResult;
  onClose: () => void;
};

export const OpenTriggerPipelineMenuItem: FC<OpenTriggerPipelineMenuItemProps> = (props) => {
  const { result, onClose } = props;

  const onOpenTriggerPipeline = () => {
    onClose();
    if (result.triggerCIPipelineUrl) {
      window.open(result.triggerCIPipelineUrl, '_blank');
    }
  };

  return (
    <BaseMenuItem
      icon={<CloudSyncOutlinedIcon />}
      title={'Open trigger pipeline'}
      onClick={onOpenTriggerPipeline}
      disabled={!result.triggerCIPipelineUrl}
    />
  );
};
