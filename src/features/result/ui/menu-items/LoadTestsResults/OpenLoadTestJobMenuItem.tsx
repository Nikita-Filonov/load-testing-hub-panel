import { BaseMenuItem } from '@/shared/ui/menus/BaseMenuItem';
import { FC } from 'react';
import { ShortLoadTestResult } from '@/entities/result/types/LoadTestResults';
import BuildCircleOutlinedIcon from '@mui/icons-material/BuildCircleOutlined';

type OpenLoadTestJobMenuItemProps = {
  result: ShortLoadTestResult;
  onClose: () => void;
};

export const OpenLoadTestJobMenuItem: FC<OpenLoadTestJobMenuItemProps> = (props) => {
  const { result, onClose } = props;

  const onOpenLoadTestsJob = () => {
    onClose();
    if (result.loadTestsCIJobUrl) {
      window.open(result.loadTestsCIJobUrl, '_blank');
    }
  };

  return (
    <BaseMenuItem
      icon={<BuildCircleOutlinedIcon />}
      title={'Open load tests job'}
      onClick={onOpenLoadTestsJob}
      disabled={!result.loadTestsCIJobUrl}
    />
  );
};
