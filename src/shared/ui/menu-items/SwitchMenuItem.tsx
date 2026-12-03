import { FC } from 'react';
import { BaseListMenuItem } from '@/shared/ui/menus/BaseListMenuItem';
import { BaseSwitch } from '@/shared/ui/switches/BaseSwitch';

type SwitchMenuItemProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export const SwitchMenuItem: FC<SwitchMenuItemProps> = (props) => {
  const { label, checked, onChange } = props;

  const onUpdate = () => onChange(!checked);

  return (
    <BaseListMenuItem
      label={label}
      onClick={onUpdate}
      secondaryAction={<BaseSwitch checked={checked} onChange={onChange} />}
    />
  );
};
