import { Badge, Button, CircularProgress, IconButton, SxProps, Theme } from '@mui/material';
import Menu from '@mui/material/Menu';
import React, { FC } from 'react';

export type BaseMenuProps = {
  children: React.ReactNode;
  icon?: React.ReactNode;
  buttonLabel?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
  buttonSx?: SxProps<Theme>;
  buttonSize?: 'small' | 'medium' | 'large';
  badgeContent?: React.ReactNode;
  menu: null | HTMLElement;
  setMenu: (menu: null | HTMLElement) => void;
};

export const BaseMenu: FC<BaseMenuProps> = (props) => {
  const {
    children,
    icon,
    buttonLabel,
    buttonSx,
    startIcon,
    endIcon,
    loading,
    disabled,
    buttonSize = 'medium',
    badgeContent,
    menu,
    setMenu
  } = props;

  const onOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setMenu(event.currentTarget);
  };

  const onClose = () => setMenu(null);

  return (
    <React.Fragment>
      {icon ? (
        <IconButton
          aria-label={buttonLabel}
          aria-haspopup="menu"
          size={buttonSize}
          onClick={onOpen}
          sx={buttonSx}
          disabled={disabled}
        >
          {loading ? (
            <CircularProgress size={24} />
          ) : (
            <Badge badgeContent={badgeContent} color="primary">
              {icon}
            </Badge>
          )}
        </IconButton>
      ) : (
        <Button
          loading={loading}
          variant={'outlined'}
          sx={buttonSx}
          onClick={onOpen}
          disabled={disabled}
          startIcon={startIcon}
          endIcon={endIcon}
        >
          {buttonLabel}
        </Button>
      )}
      <Menu anchorEl={menu} open={Boolean(menu)} onClose={onClose} disableScrollLock={true}>
        {children}
      </Menu>
    </React.Fragment>
  );
};
