import type { ValidationError } from './Models';
import { getQueryString } from './Utils';

export interface ResourceRequest {
  url: string;
  query?: object;
  body?: unknown;
  signal?: AbortSignal;
}

type Method = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export class RequestError extends Error {
  constructor(
    readonly status: number,
    readonly validationErrors: ValidationError[] = []
  ) {
    super(`Request failed with HTTP ${status}`);
  }
}

export function getValidationErrors(error: unknown) {
  return error instanceof RequestError ? error.validationErrors : [];
}

export async function requestJSON<T>(baseUrl: string, method: Method, request: ResourceRequest): Promise<T> {
  const { url, query, body, signal } = request;
  const response = await fetch(baseUrl + url + getQueryString(query), {
    method,
    signal,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  if (!response.ok) {
    if (response.status === 422) {
      const details = await response.json().catch(() => null);
      throw new RequestError(response.status, Array.isArray(details?.detail) ? details.detail : []);
    }
    throw new RequestError(response.status);
  }
  if (response.status === 204 || response.status === 205) return null as T;
  return response.json();
}
