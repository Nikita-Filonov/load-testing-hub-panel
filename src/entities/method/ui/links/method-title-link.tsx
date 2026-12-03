import { BaseRouterLink } from '@/shared/ui/links/base-router-link';
import { FC } from 'react';
import { useMethodsNavigation } from '@/entities/method/lib/hooks';
import { ProtocolType } from '@/entities/result/types/method-results';

type MethodTitleLinkProps = {
  method: string;
  protocol: ProtocolType;
};

export const MethodTitleLink: FC<MethodTitleLinkProps> = ({ method, protocol }) => {
  const { getMethodURL, getMethodRoute } = useMethodsNavigation();

  return (
    <BaseRouterLink to={getMethodRoute({ method, protocol })} copyURL={getMethodURL({ method, protocol })} allowCopy>
      {method}
    </BaseRouterLink>
  );
};
