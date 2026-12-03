import { ResultCompareLabel } from '@/entities/result/ui/labels/ResultCompareLabel';
import { BaseLabelsView } from '@/shared/ui/labels/BaseLabelsView';
import { MethodResultProtocolLabel } from './MethodResultProtocolLabel';
import { MethodResultDetails } from '@/entities/result/types/MethodResults';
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
