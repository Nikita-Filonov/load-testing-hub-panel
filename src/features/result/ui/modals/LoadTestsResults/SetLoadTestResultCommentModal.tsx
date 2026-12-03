import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { getValidationErrors } from '@/shared/api/http/HTTPClient';
import { useUpdateLoadTestResult } from '@/entities/result/api/load-test-results-mutations';
import { useQuery } from '@tanstack/react-query';
import { loadTestResultsApi } from '@/entities/result/api/load-test-results-api';
import { INITIAL_LOAD_TEST_RESULTS } from '@/entities/result/model/LoadTestResults/InitialState';
import { BaseModal } from '@/shared/ui/modals/BaseModal';
import { FC, useEffect, useState } from 'react';
import { UpdateLoadTestResultRequest } from '@/entities/result/types/LoadTestResults';
import { SetLoadTestResultCommentForm } from '@/features/result/ui/forms/LoadTestResults/SetLoadTestResultCommentForm';

type SetLoadTestResultCommentModalProps = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  loadTestResultId: number;
};

const SetLoadTestResultCommentModal: FC<SetLoadTestResultCommentModalProps> = ({
  modal,
  setModal,
  loadTestResultId
}) => {
  const scenario = useSelectedScenario();

  const mutation = useUpdateLoadTestResult();
  const validationErrors = getValidationErrors(mutation.error);
  const loadTestResultDetailsQuery = useQuery({
    ...loadTestResultsApi.getLoadTestResultDetails(loadTestResultId, { scenarioId: scenario.id }),
    enabled: Boolean(modal)
  });
  const details = loadTestResultDetailsQuery.data?.details ?? INITIAL_LOAD_TEST_RESULTS.loadTestResultDetails;
  const [request, setRequest] = useState<UpdateLoadTestResultRequest>({
    comment: details.comment
  });

  useEffect(() => {
    if (modal) {
      setRequest({ comment: details.comment });
    }
  }, [modal, details]);

  const onClose = () => {
    setModal(false);
    mutation.reset();
  };

  const onSetComment = () => {
    mutation.mutate({ loadTestResultId, query: { scenarioId: scenario.id }, request }, { onSuccess: onClose });
  };

  return (
    <BaseModal
      title={'Set load test result comment'}
      modal={modal}
      loading={loadTestResultDetailsQuery.isFetching}
      confirmDisabled={!loadTestResultDetailsQuery.data}
      setModal={setModal}
      onCancel={onClose}
      onConfirm={onSetComment}
      confirmLoading={mutation.isPending}
    >
      <SetLoadTestResultCommentForm request={request} setRequest={setRequest} validationErrors={validationErrors} />
    </BaseModal>
  );
};

export default SetLoadTestResultCommentModal;
