import { Grid, Typography } from '@mui/material';
import { Method } from '@/entities/method/types/Methods';
import { FC } from 'react';
import { NumberOfRequestsProgress } from '@/entities/result/ui/progress/NumberOfRequestsProgress';
import { MethodTitleLink } from '@/entities/method/ui/links/MethodTitleLink';
import { BasePaper } from '@/shared/ui/views/BasePaper';
import { MethodViewMenuItem } from '@/features/method/ui/menus/MethodViewMenuItem';
import { MetricName } from '@/entities/metric/types/Base';
import { MethodResultProtocolLabel } from '@/entities/result/ui/labels/MethodResults/MethodResultProtocolLabel';

type MethodViewProps = {
  method: Method;
};

export const MethodView: FC<MethodViewProps> = ({ method }) => {
  return (
    <BasePaper sx={{ mb: 3 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 10 }} sx={{ display: 'flex', alignItems: 'center' }}>
          <MethodTitleLink method={method.method} protocol={method.protocol} />
        </Grid>
        <Grid size={{ xs: 2 }} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <MethodViewMenuItem method={method.method} protocol={method.protocol} />
        </Grid>
        <Grid size={{ xs: 6 }}>
          <Typography variant={'body2'}>
            <b>{MetricName.RequestsPerSecond}:</b> {method.requestsPerSecond}
          </Typography>
        </Grid>
        <Grid size={{ xs: 6 }} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <NumberOfRequestsProgress
            requests={method.numberOfRequests}
            failures={method.numberOfFailures}
            requestsTitle={MetricName.NumberOfRequests}
            failuresTitle={MetricName.NumberOfFailures}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography variant={'body2'}>
            <b>{MetricName.AverageResponseTime}:</b> {method.averageResponseTime}
          </Typography>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <MethodResultProtocolLabel protocol={method.protocol} />
        </Grid>
      </Grid>
    </BasePaper>
  );
};
