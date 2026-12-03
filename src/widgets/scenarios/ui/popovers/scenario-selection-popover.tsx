import { Fragment, MouseEvent, useState } from 'react';
import ScenarioSelectionLabel from '@/entities/scenario/ui/labels/scenario-selection-label';
import { BasePopover } from '@/shared/ui/popovers/base-popover';
import ScenarioSelectionListView from '@/widgets/scenarios/scenario-selection-list-view';

export const ScenarioSelectionPopover = () => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  const onOpen = (event: MouseEvent<HTMLDivElement>) => setAnchor(event.currentTarget);

  const onClose = () => setAnchor(null);

  return (
    <Fragment>
      <ScenarioSelectionLabel onSelectScenario={onOpen} />
      <BasePopover anchor={anchor} setAnchor={setAnchor}>
        <ScenarioSelectionListView onSelectScenarioCallback={onClose} />
      </BasePopover>
    </Fragment>
  );
};
