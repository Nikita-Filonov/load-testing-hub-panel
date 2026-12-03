import Box from '@mui/material/Box';
import { useMemo } from 'react';

import { CreateIntegrationRequest, UpdateIntegrationRequest } from '@/entities/integration/types/integrations';
import { CreateIntegrationFormAlert } from '@/entities/integration/ui/alerts/create-integration-form-alert';
import { IntegrationEnvironmentTypeSelect } from '@/features/integration/ui/selects/integration-environment-type-select';
import { IntegrationSystemTypeSelect } from '@/features/integration/ui/selects/integration-system-type-select';
import { ValidationError, getValidationError } from '@/shared/api/http';
import { BaseNumberTextField } from '@/shared/ui/text-fields/base-number-text-field';
import { BaseTextField } from '@/shared/ui/text-fields/base-text-field';

type Props<T extends UpdateIntegrationRequest> = {
  request: T;
  setRequest: (request: T) => void;
  validationErrors: ValidationError[];
};

export const CreateIntegrationForm = <T extends UpdateIntegrationRequest>(props: Props<T>) => {
  const { request, setRequest, validationErrors } = props;

  const onRequest =
    <T,>(key: keyof CreateIntegrationRequest) =>
    (value: T) => {
      setRequest({ ...request, [key]: value });
    };

  const errors = useMemo(
    () => ({
      name: getValidationError({ location: 'body.name', validationErrors }),
      urlTemplate: getValidationError({ location: 'body.urlTemplate', validationErrors })
    }),
    [validationErrors]
  );

  return (
    <Box>
      <CreateIntegrationFormAlert />
      <BaseTextField
        value={request.name}
        onChange={onRequest('name')}
        label={'Name'}
        error={Boolean(errors.name)}
        helperText={errors.name?.msg}
      />
      <BaseNumberTextField value={request.orderIndex} onChange={onRequest('orderIndex')} label={'Order index'} />
      <IntegrationSystemTypeSelect type={request.systemType} onSelectType={onRequest('systemType')} />
      <IntegrationEnvironmentTypeSelect type={request.environmentType} onSelectType={onRequest('environmentType')} />
      <BaseTextField
        multiline
        rows={7}
        value={request.urlTemplate}
        onChange={onRequest('urlTemplate')}
        label={'URL template'}
        error={Boolean(errors.urlTemplate)}
        helperText={
          errors.urlTemplate
            ? errors.urlTemplate.msg
            : 'Provide a URL template to dynamically build URLs for opening integrations'
        }
      />
    </Box>
  );
};
