import WebhookIcon from '@mui/icons-material/Webhook';
import { FC } from 'react';

import { useMethodsNavigation } from '@/entities/method/lib/hooks';
import { getMethodLabel } from '@/entities/method/lib/utils';
import { useMethodResultDetailsQuery } from '@/entities/result';
import { INITIAL_METHOD_RESULTS } from '@/entities/result/model/method-results/initial-state';
import { MethodResultDetailsLabelsView } from '@/entities/result/ui/labels/method-results/method-result-details-labels-view';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { WidgetView } from '@/shared/ui/views/widget-view';

import { BaseMethodResultDetailsView } from './base-method-result-details-view';

type MethodResultViewProps = {
  methodResultId: number;
};

const MethodResultDetailsView: FC<MethodResultViewProps> = ({ methodResultId }) => {
  const scenario = useSelectedScenario();

  const { navigateMethodDetails } = useMethodsNavigation();

  const methodResultDetailsQuery = useMethodResultDetailsQuery(
    methodResultId,
    { scenarioId: scenario.id },
    { enabled: Boolean(methodResultId) }
  );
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
