import { useMatches } from 'react-router-dom';

import { BaseBreadcrumbs } from '@/shared/ui/navigation/base-breadcrumbs';
import { MainDrawer } from '@/widgets/navigation/main/main-drawer';
import { ServicesDrawer } from '@/widgets/services/ui/navigation/services-drawer';

export function RouteNavigationLayout({ service = false }: { service?: boolean }) {
  const items = useMatches().flatMap(({ handle, pathname }) => {
    const route = handle as { breadcrumb?: string } | undefined;
    return route?.breadcrumb ? [{ to: pathname, label: route.breadcrumb }] : [];
  });
  const breadcrumbs = <BaseBreadcrumbs items={items} />;
  return service ? <ServicesDrawer breadcrumbs={breadcrumbs} /> : <MainDrawer breadcrumbs={breadcrumbs} />;
}
