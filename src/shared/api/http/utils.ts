import qs from 'qs';
import { ValidationError } from './models';

type GetValidationErrorProps = {
  location: string;
  validationErrors: ValidationError[];
};

export const getQueryString = (query?: object | null): string => {
  return qs.stringify(query, {
    skipNulls: true,
    arrayFormat: 'repeat',
    addQueryPrefix: true
  });
};

export const getValidationError = ({ location, validationErrors }: GetValidationErrorProps): ValidationError | null => {
  if (!validationErrors) return null;

  return validationErrors.find((error) => error.loc.join('.') === location) || null;
};
