import { FC } from 'react';

import { useRatioResultsQuery } from '@/entities/result';
import { INITIAL_RATIO_RESULTS } from '@/entities/result/model/ratio-results/initial-state';
import { RatioResultsTreeView } from '@/entities/result/ui/tree-view/ratio-results/ratio-results-tree-view';
import { EmptyView } from '@/shared/ui/views/empty-view';
import { WidgetView } from '@/shared/ui/views/widget-view';

type RatioResultsViewProps = {
  loadTestResultId: number;
};

const RatioResultsView: FC<RatioResultsViewProps> = (props) => {
  const { loadTestResultId } = props;

  const ratioResultsQuery = useRatioResultsQuery(loadTestResultId, { enabled: Boolean(loadTestResultId) });
  const ratioResultsTotal = ratioResultsQuery.data?.ratioTotal ?? INITIAL_RATIO_RESULTS.ratioResultsTotal;
  const ratioResultsPerClass = ratioResultsQuery.data?.ratioPerClass ?? INITIAL_RATIO_RESULTS.ratioResultsPerClass;

  return (
    <WidgetView sx={{ mt: 3 }} title={'Ratio'} loading={ratioResultsQuery.isFetching}>
      {ratioResultsTotal.length === 0 && ratioResultsPerClass.length === 0 && (
        <EmptyView
          title={'There is no ratio for this result'}
          description={
            'The script load distribution will be displayed here, for some reason this script does not have this information'
          }
        />
      )}
      {ratioResultsTotal.length > 0 && <RatioResultsTreeView title={'Total ratio'} results={ratioResultsTotal} />}
      {ratioResultsPerClass.length > 0 && (
        <RatioResultsTreeView title={'Ratio per class'} results={ratioResultsPerClass} />
      )}
    </WidgetView>
  );
};

export default RatioResultsView;
