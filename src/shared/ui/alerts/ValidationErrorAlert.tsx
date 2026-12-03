import { Alert } from '@mui/material';
import { FC } from 'react';

import { ValidationError } from '@/shared/api/http';

type Props = {
  error: ValidationError;
};

export const ValidationErrorAlert: FC<Props> = ({ error }) => {
  return (
    <Alert severity="error" variant="outlined">
      {error.msg}
    </Alert>
  );
};
