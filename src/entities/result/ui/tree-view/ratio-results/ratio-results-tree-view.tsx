import { BaseTreeView } from '@/shared/ui/tree-view/base-tree-view';
import { RatioResult } from '@/entities/result/types/ratio-results';
import { FC } from 'react';
import { RatioResultsTreeViewItem } from './ratio-results-tree-view-item';
import { BoxView } from '@/shared/ui/views/box-view';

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
