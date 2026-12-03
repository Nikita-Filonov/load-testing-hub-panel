import { FC, useState } from 'react';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import { ResultCompare } from '@/entities/result/types/result-compare';
import { BaseTooltip } from '@/shared/ui/tooltips/base-tooltip';
import { BaseLabel } from '@/shared/ui/labels/base-label';
import { CompareExplanationTooltipView } from '@/entities/comparison/ui/tooltips/compare-explain-tooltip-view';
import { getCompareColor, getCompareTitle } from '@/entities/comparison/lib/compare/utils';

type ResultCompareLabelProps = {
  compare: ResultCompare;
  context: 'average' | 'previous';
};

export const ResultCompareLabel: FC<ResultCompareLabelProps> = (props) => {
  const { compare, context } = props;

  const [open, setOpen] = useState(false);

  const onOpen = () => setOpen(true);

  return (
    <BaseTooltip open={open} title={<CompareExplanationTooltipView summary={compare.explanation} />} setOpen={setOpen}>
      <BaseLabel
        icon={compare.highlight ? <ErrorOutlineIcon fontSize={'small'} /> : undefined}
        label={getCompareTitle({ percent: compare.compare, context })}
        color={compare.highlight ? 'error' : getCompareColor(compare?.compare)}
        onClick={onOpen}
      />
    </BaseTooltip>
  );
};
