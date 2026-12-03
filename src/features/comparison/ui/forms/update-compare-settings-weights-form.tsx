import Box from '@mui/material/Box';
import { CompareSettingsWeights } from '@/entities/comparison/types/compare-settings';
import { FC } from 'react';
import { BaseInfoRowView } from '@/shared/ui/views/base-info-row-view';
import { sumCompareSettingsWeights } from '@/entities/comparison/lib/utils';
import { MetricsForm } from '@/features/metric/ui/forms/metrics-form';
import { ContentLengthForm } from '@/features/metric/ui/forms/content-length-form';
import { NumberOfUsersForm } from '@/features/metric/ui/forms/number-of-users-form';

type UpdateCompareSettingsWeightsFormProps = {
  weights: CompareSettingsWeights;
  setWeights: (weights: CompareSettingsWeights) => void;
};

export const UpdateCompareSettingsWeightsForm: FC<UpdateCompareSettingsWeightsFormProps> = (props) => {
  const { weights, setWeights } = props;

  return (
    <Box>
      <BaseInfoRowView name={'Sum of metrics'} value={`${sumCompareSettingsWeights(weights)} / 1`} />
      <MetricsForm data={weights} setData={setWeights} />
      <ContentLengthForm data={weights} setData={setWeights} />
      <NumberOfUsersForm data={weights} setData={setWeights} />
    </Box>
  );
};
