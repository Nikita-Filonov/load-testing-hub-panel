import MoreVertIcon from '@mui/icons-material/MoreVert';
import { ViewDetailsMenuItem } from '@/shared/ui/menu-items/view-details-menu-item';
import { BaseMenu } from '@/shared/ui/menus/base-menu';
import { FC, useState } from 'react';
import { CopyDetailsURLMenuItem } from '@/shared/ui/menu-items/copy-details-url-menu-item';
import { useMethodsNavigation } from '@/entities/method/lib/hooks';
import { ProtocolType } from '@/entities/result/types/method-results';

type MethodViewMenuItemProps = {
  method: string;
  protocol: ProtocolType;
};

export const MethodViewMenuItem: FC<MethodViewMenuItemProps> = ({ method, protocol }) => {
  const { getMethodURL, navigateMethodDetails } = useMethodsNavigation();
  const [menu, setMenu] = useState<null | HTMLElement>(null);

  const onClose = () => setMenu(null);

  const onViewDetails = () => {
    onClose();
    navigateMethodDetails({ method, protocol });
  };

  const onCopyDetailsURL = async () => {
    onClose();
    await navigator.clipboard.writeText(getMethodURL({ method, protocol }));
  };

  return (
    <BaseMenu menu={menu} setMenu={setMenu} icon={<MoreVertIcon fontSize={'small'} />} buttonSize={'small'}>
      <ViewDetailsMenuItem onDetails={onViewDetails} />
      <CopyDetailsURLMenuItem onCopy={onCopyDetailsURL} />
    </BaseMenu>
  );
};
