import { ResultCompareLabel } from '@/entities/result/ui/labels/result-compare-label';
import { BaseLabelsView } from '@/shared/ui/labels/base-labels-view';
import { MethodResultProtocolLabel } from './method-result-protocol-label';
import { MethodResultDetails } from '@/entities/result/types/method-results';
import { FC } from 'react';

type Props = {
  details: MethodResultDetails;
};

export const MethodResultDetailsLabelsView: FC<Props> = ({ details }) => {
  return (
    <BaseLabelsView listItemSx={(index) => ({ ml: index === 0 ? 0 : 0.5 })} containerSx={{ ml: 0 }}>
      <MethodResultProtocolLabel protocol={details.protocol} />
      {details.compare && <ResultCompareLabel compare={details.compare.compareWithAverage} context={'average'} />}
      {details.compare && <ResultCompareLabel compare={details.compare.compareWithPrevious} context={'previous'} />}
    </BaseLabelsView>
  );
};
