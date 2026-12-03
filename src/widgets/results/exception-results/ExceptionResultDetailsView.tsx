import { FC } from 'react';

import { useExceptionResultDetailsQuery } from '@/entities/result';
import { INITIAL_EXCEPTION_RESULTS } from '@/entities/result/model/ExceptionResults/InitialState';
import { BaseInfoRowView } from '@/shared/ui/views/BaseInfoRowView';
import { CodeView } from '@/shared/ui/views/CodeView';
import { WidgetInfoRowsView } from '@/shared/ui/views/WidgetInfoRowsView';
import { WidgetView } from '@/shared/ui/views/WidgetView';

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
