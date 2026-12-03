import { useQuery } from '@tanstack/react-query';
import { exceptionResultsApi } from '@/entities/result/api/exception-results-api';
import { INITIAL_EXCEPTION_RESULTS } from '@/entities/result/model/ExceptionResults/InitialState';
import { FC } from 'react';
import { WidgetInfoRowsView } from '@/shared/ui/views/WidgetInfoRowsView';
import { BaseInfoRowView } from '@/shared/ui/views/BaseInfoRowView';
import { WidgetView } from '@/shared/ui/views/WidgetView';
import { CodeView } from '@/shared/ui/views/CodeView';

type ExceptionResultDetailsViewProps = {
  exceptionResultId: number;
};

const ExceptionResultDetailsView: FC<ExceptionResultDetailsViewProps> = (props) => {
  const { exceptionResultId } = props;

  const exceptionResultDetailsQuery = useQuery({
    ...exceptionResultsApi.getExceptionResultDetails(exceptionResultId),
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
