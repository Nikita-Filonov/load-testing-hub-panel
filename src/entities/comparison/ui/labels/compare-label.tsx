import { SxProps, Theme } from '@mui/material';
import { FC, useState } from 'react';
import { BaseLabel } from '@/shared/ui/labels/base-label';
import { getCompareColor, getCompareTitle } from '@/entities/comparison/lib/compare/utils';
import { BaseCompare } from '@/entities/comparison/types/compares';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import { CompareExplanationTooltipView } from '@/entities/comparison/ui/tooltips/compare-explain-tooltip-view';
import { BaseTooltip } from '@/shared/ui/tooltips/base-tooltip';

type CompareLabelProps = {
  sx?: SxProps<Theme>;
  compare: BaseCompare;
};

export const CompareLabel: FC<CompareLabelProps> = ({ sx, compare }) => {
  const [open, setOpen] = useState(false);

  const onOpen = () => setOpen(true);

  return (
    <BaseTooltip open={open} title={<CompareExplanationTooltipView summary={compare.explanation} />} setOpen={setOpen}>
      <BaseLabel
        sx={sx}
        icon={compare.highlight ? <ErrorOutlineIcon fontSize={'small'} /> : undefined}
        color={compare.highlight ? 'error' : getCompareColor(compare.compare)}
        label={getCompareTitle({ percent: compare.compare, context: 'comparable' })}
        onClick={onOpen}
      />
    </BaseTooltip>
  );
};
