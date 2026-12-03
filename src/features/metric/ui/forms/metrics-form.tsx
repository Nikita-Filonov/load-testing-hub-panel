import { Metrics } from '@/entities/metric/types/base';
import Box from '@mui/material/Box';
import { ResponseTimesForm } from './response-times-form';
import { NumberOfRequestsForm } from './number-of-requests-form';
import { PercentilesForm } from './percentiles-form';
import { RequestsPerSecondForm } from './requests-per-second-form';

type MetricsFormProps<T extends Metrics> = {
  data: T;
  setData: (data: T) => void;
};

export const MetricsForm = <T extends Metrics>({ data, setData }: MetricsFormProps<T>) => {
  return (
    <Box>
      <ResponseTimesForm data={data} setData={setData} />
      <NumberOfRequestsForm data={data} setData={setData} />
      <RequestsPerSecondForm data={data} setData={setData} />
      <PercentilesForm data={data} setData={setData} />
    </Box>
  );
};
