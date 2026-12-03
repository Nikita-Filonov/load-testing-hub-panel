import { SxProps, Theme } from '@mui/material';
import { FC, useState } from 'react';
import { BaseLabel } from '@/shared/ui/labels/BaseLabel';
import { getCompareColor, getCompareTitle } from '@/entities/comparison/lib/compare/Utils';
import { BaseCompare } from '@/entities/comparison/types/Compares';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import { CompareExplanationTooltipView } from '@/entities/comparison/ui/tooltips/CompareExplainTooltipView';
import { BaseTooltip } from '@/shared/ui/tooltips/BaseTooltip';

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
