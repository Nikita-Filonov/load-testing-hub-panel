import { FC, useState } from 'react';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import { ResultCompare } from '@/entities/result/types/ResultCompare';
import { BaseTooltip } from '@/shared/ui/tooltips/BaseTooltip';
import { BaseLabel } from '@/shared/ui/labels/BaseLabel';
import { CompareExplanationTooltipView } from '@/entities/comparison/ui/tooltips/CompareExplainTooltipView';
import { getCompareColor, getCompareTitle } from '@/entities/comparison/lib/compare/Utils';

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
