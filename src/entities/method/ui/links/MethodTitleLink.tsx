import { BaseRouterLink } from '@/shared/ui/links/BaseRouterLink';
import { FC } from 'react';
import { useMethodsNavigation } from '@/entities/method/lib/Hooks';
import { ProtocolType } from '@/entities/result/types/MethodResults';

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
