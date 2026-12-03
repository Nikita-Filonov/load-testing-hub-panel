import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import { BaseMenuItem } from '@/shared/ui/menus/base-menu-item';
import { FC } from 'react';

type DeleteMenuItemProps = {
  onDelete: () => void;
};

export const DeleteMenuItem: FC<DeleteMenuItemProps> = ({ onDelete }) => {
  return <BaseMenuItem icon={<DeleteOutlinedIcon />} title={'Delete'} onClick={onDelete} />;
};
