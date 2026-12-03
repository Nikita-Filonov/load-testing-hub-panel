import { FC } from 'react';

import { useExceptionResultDetailsQuery } from '@/entities/result';
import { INITIAL_EXCEPTION_RESULTS } from '@/entities/result/model/exception-results/initial-state';
import { BaseInfoRowView } from '@/shared/ui/views/base-info-row-view';
import { CodeView } from '@/shared/ui/views/code-view';
import { WidgetInfoRowsView } from '@/shared/ui/views/widget-info-rows-view';
import { WidgetView } from '@/shared/ui/views/widget-view';

type ExceptionResultDetailsViewProps = {
  exceptionResultId: number;
};

const ExceptionResultDetailsView: FC<ExceptionResultDetailsViewProps> = (props) => {
  const { exceptionResultId } = props;

  const exceptionResultDetailsQuery = useExceptionResultDetailsQuery(exceptionResultId, {
    enabled: Boolean(exceptionResultId)
  });
  const details = exceptionResultDetailsQuery.data?.details ?? INITIAL_EXCEPTION_RESULTS.exceptionResultDetails;

  return (
    <WidgetView flat loading={exceptionResultDetailsQuery.isFetching}>
      <WidgetInfoRowsView containerSx={{ mt: 0 }}>
        <BaseInfoRowView name={'Number of exceptions'} value={details.numberOfExceptions} />
        <CodeView title={'Message'} content={details.message} />
        <CodeView title={'Details'} content={details.details} />
      </WidgetInfoRowsView>
    </WidgetView>
  );
};

export default ExceptionResultDetailsView;
