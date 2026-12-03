import { FC, useEffect, useState } from 'react';

import { useLoadTestResultDetailsQuery, useUpdateLoadTestResult } from '@/entities/result';
import { INITIAL_LOAD_TEST_RESULTS } from '@/entities/result/model/load-test-results/initial-state';
import { UpdateLoadTestResultRequest } from '@/entities/result/types/load-test-results';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { SetLoadTestResultCommentForm } from '@/features/result/ui/forms/load-test-results/set-load-test-result-comment-form';
import { getValidationErrors } from '@/shared/api/http';
import { BaseModal } from '@/shared/ui/modals/base-modal';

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
  const loadTestResultDetailsQuery = useLoadTestResultDetailsQuery(
    loadTestResultId,
    { scenarioId: scenario.id },
    { enabled: Boolean(modal) }
  );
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
