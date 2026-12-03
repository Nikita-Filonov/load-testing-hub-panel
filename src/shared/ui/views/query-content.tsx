import { Alert, Button } from '@mui/material';
import type { ReactNode } from 'react';
import type { UseQueryResult } from '@tanstack/react-query';
import { LoadingView } from './loading-view';

export type ContentQuery<Data> = Pick<UseQueryResult<Data>, 'data' | 'isError' | 'isFetching' | 'refetch'>;

type Props<Data> = {
  query: ContentQuery<Data>;
  label: string;
  children: (data: Data) => ReactNode;
};

export function QueryContent<Data>({ query, label, children }: Props<Data>) {
  const { data, isError, isFetching, refetch } = query;
  return (
    <>
      {isError && (
        <Alert
          severity={data === undefined ? 'error' : 'warning'}
          action={
            <Button color="inherit" disabled={isFetching} onClick={() => void refetch()}>
              Retry
            </Button>
          }
        >
          {data === undefined
            ? `Could not load ${label}.`
            : `Could not refresh ${label}. Showing the last loaded data.`}
        </Alert>
      )}
      {data !== undefined ? children(data) : !isError && <LoadingView height={400} />}
    </>
  );
}
