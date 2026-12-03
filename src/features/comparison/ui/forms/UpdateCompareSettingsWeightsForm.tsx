import Box from '@mui/material/Box';
import { CompareSettingsWeights } from '@/entities/comparison/types/CompareSettings';
import { FC } from 'react';
import { BaseInfoRowView } from '@/shared/ui/views/BaseInfoRowView';
import { sumCompareSettingsWeights } from '@/entities/comparison/lib/Utils';
import { MetricsForm } from '@/features/metric/ui/forms/MetricsForm';
import { ContentLengthForm } from '@/features/metric/ui/forms/ContentLengthForm';
import { NumberOfUsersForm } from '@/features/metric/ui/forms/NumberOfUsersForm';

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
