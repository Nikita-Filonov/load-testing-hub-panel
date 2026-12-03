import type { ValidationError } from './models';

function validationErrors(detail: unknown): ValidationError[] {
  if (!Array.isArray(detail)) return [];
  return detail.flatMap((entry) => {
    if (!entry || typeof entry.msg !== 'string') return [];
    const loc = Array.isArray(entry.loc)
      ? entry.loc.filter((part: unknown) => typeof part === 'string' || typeof part === 'number')
      : [];
    return [{ loc, msg: entry.msg }];
  });
}

export class RequestError extends Error {
  readonly validationErrors: ValidationError[];

  constructor(
    readonly status: number,
    readonly payload?: unknown
  ) {
    super(`Request failed with HTTP ${status}`);
    const detail = payload && typeof payload === 'object' && 'detail' in payload ? payload.detail : undefined;
    this.validationErrors = status === 422 ? validationErrors(detail) : [];
  }
}

export const getValidationErrors = (error: unknown) => (error instanceof RequestError ? error.validationErrors : []);
