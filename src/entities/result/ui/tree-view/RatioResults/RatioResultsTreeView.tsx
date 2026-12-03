import { BaseTreeView } from '@/shared/ui/tree-view/BaseTreeView';
import { RatioResult } from '@/entities/result/types/RatioResults';
import { FC } from 'react';
import { RatioResultsTreeViewItem } from './RatioResultsTreeViewItem';
import { BoxView } from '@/shared/ui/views/BoxView';

type RatioResultsTreeViewProps = {
  title: string;
  results: RatioResult[];
};

export const RatioResultsTreeView: FC<RatioResultsTreeViewProps> = (props) => {
  const { title, results } = props;

  return (
    <BoxView title={title}>
      <BaseTreeView sx={{ mt: 2 }}>
        {results.map((result) => (
          <RatioResultsTreeViewItem key={result.id} result={result} />
        ))}
      </BaseTreeView>
    </BoxView>
  );
};
