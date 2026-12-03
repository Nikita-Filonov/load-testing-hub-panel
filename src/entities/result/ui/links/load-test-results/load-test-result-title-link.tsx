import { BaseRouterLink } from '@/shared/ui/links/base-router-link';
import { LoadTestResult } from '@/entities/result/types/load-test-results';
import { FC } from 'react';
import { getLoadTestResultTitle } from '@/entities/result/lib/utils';
import { useLoadTestResultsNavigation } from '@/entities/result/lib/hooks';

type LoadTestResultTitleLinkProps = {
  result: LoadTestResult;
};

export const LoadTestResultTitleLink: FC<LoadTestResultTitleLinkProps> = ({ result }) => {
  const { getLoadTestResultDetailsURL, getLoadTestResultDetailsRoute } = useLoadTestResultsNavigation();

  return (
    <BaseRouterLink
      to={{ pathname: getLoadTestResultDetailsRoute(result.id) }}
      copyURL={getLoadTestResultDetailsURL(result.id)}
      allowCopy
    >
      {getLoadTestResultTitle(result)}
    </BaseRouterLink>
  );
};
