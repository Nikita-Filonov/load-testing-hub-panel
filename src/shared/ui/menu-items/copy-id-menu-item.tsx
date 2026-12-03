import { BaseMenuItem } from '@/shared/ui/menus/base-menu-item';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { FC } from 'react';

type CopyIDMenuItemProps = {
  onCopy: () => void;
};

export const CopyIDMenuItem: FC<CopyIDMenuItemProps> = ({ onCopy }) => {
  return <BaseMenuItem icon={<ContentCopyIcon />} title={'Copy identifier'} onClick={onCopy} />;
};
