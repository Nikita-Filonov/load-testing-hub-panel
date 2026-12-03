import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { useQuery } from '@tanstack/react-query';
import { methodResultsApi } from '@/entities/result/api/method-results-api';
import { FC } from 'react';
import { BaseMethodResultDetailsView } from './BaseMethodResultDetailsView';
import { MethodResultDetailsLabelsView } from '@/entities/result/ui/labels/MethodResults/MethodResultDetailsLabelsView';
import { INITIAL_METHOD_RESULTS } from '@/entities/result/model/MethodResults/InitialState';
import { WidgetView } from '@/shared/ui/views/WidgetView';
import WebhookIcon from '@mui/icons-material/Webhook';
import { useMethodsNavigation } from '@/entities/method/lib/Hooks';
import { getMethodLabel } from '@/entities/method/lib/Utils';

type MethodResultViewProps = {
  methodResultId: number;
};

const MethodResultDetailsView: FC<MethodResultViewProps> = ({ methodResultId }) => {
  const scenario = useSelectedScenario();

  const { navigateMethodDetails } = useMethodsNavigation();

  const methodResultDetailsQuery = useQuery({
    ...methodResultsApi.getMethodResultDetails(methodResultId, { scenarioId: scenario.id }),
    enabled: Boolean(methodResultId)
  });
  const details = methodResultDetailsQuery.data?.details ?? INITIAL_METHOD_RESULTS.methodResultDetails;

  const onMethodAnalytics = () => navigateMethodDetails(details);

  return (
    <WidgetView
      title={`Values for ${getMethodLabel(details)} method`}
      label={<MethodResultDetailsLabelsView details={details} />}
      loading={methodResultDetailsQuery.isFetching}
      actions={[{ icon: <WebhookIcon fontSize={'small'} />, onClick: onMethodAnalytics }]}
    >
      <BaseMethodResultDetailsView details={details} />
    </WidgetView>
  );
};

export default MethodResultDetailsView;
