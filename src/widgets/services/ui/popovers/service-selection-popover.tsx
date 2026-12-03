import { Fragment, MouseEvent, useState } from 'react';
import ServiceSelectionLabel from '@/entities/service/ui/labels/service-selection-label';
import ServiceSelectionListView from '@/widgets/services/service-selection-list-view';
import { BasePopover } from '@/shared/ui/popovers/base-popover';

export const ServiceSelectionPopover = () => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  const onOpen = (event: MouseEvent<HTMLDivElement>) => setAnchor(event.currentTarget);

  const onClose = () => setAnchor(null);

  return (
    <Fragment>
      <ServiceSelectionLabel onSelectService={onOpen} />
      <BasePopover anchor={anchor} setAnchor={setAnchor}>
        <ServiceSelectionListView onSelectServiceCallback={onClose} />
      </BasePopover>
    </Fragment>
  );
};
