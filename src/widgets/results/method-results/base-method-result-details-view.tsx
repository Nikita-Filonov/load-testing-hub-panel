import { Fragment } from 'react';
import { WidgetInfoRowsView } from '@/shared/ui/views/widget-info-rows-view';
import { BaseInfoRowView } from '@/shared/ui/views/base-info-row-view';
import { MetricName, Metrics } from '@/entities/metric/types/base';
import { PercentilesTable } from '@/entities/metric/ui/tables/percentiles/percentiles-table';
import { ContentLength } from '@/entities/metric/types/content-length';

interface MethodDetails extends Metrics, ContentLength {
  method: string;
}

type BaseMethodResultDetailsViewProps<T extends MethodDetails> = {
  details: T;
};

export const BaseMethodResultDetailsView = <T extends MethodDetails>(props: BaseMethodResultDetailsViewProps<T>) => {
  const { details } = props;

  return (
    <Fragment>
      <WidgetInfoRowsView>
        <BaseInfoRowView name={'Method'} value={details.method} />
        <BaseInfoRowView name={MetricName.NumberOfRequests} value={details.numberOfRequests} />
        <BaseInfoRowView name={MetricName.RequestsPerSecond} value={details.requestsPerSecond} />
        <BaseInfoRowView name={MetricName.NumberOfFailures} value={details.numberOfFailures} />
        <BaseInfoRowView name={MetricName.FailuresPerSecond} value={details.failuresPerSecond} />
        <BaseInfoRowView name={MetricName.MaxResponseTime} value={details.maxResponseTime} />
        <BaseInfoRowView name={MetricName.MinResponseTime} value={details.minResponseTime} />
        <BaseInfoRowView name={MetricName.MedianResponseTime} value={details.medianResponseTime} />
        <BaseInfoRowView name={MetricName.AverageResponseTime} value={details.averageResponseTime} />
        <BaseInfoRowView name={MetricName.AverageContentLength} value={details.averageContentLength} />
      </WidgetInfoRowsView>
      <PercentilesTable percentiles={details} />
    </Fragment>
  );
};
