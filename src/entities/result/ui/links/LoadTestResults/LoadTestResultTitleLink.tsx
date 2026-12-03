import { BaseRouterLink } from '@/shared/ui/links/BaseRouterLink';
import { LoadTestResult } from '@/entities/result/types/LoadTestResults';
import { FC } from 'react';
import { getLoadTestResultTitle } from '@/entities/result/lib/Utils';
import { useLoadTestResultsNavigation } from '@/entities/result/lib/Hooks';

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
