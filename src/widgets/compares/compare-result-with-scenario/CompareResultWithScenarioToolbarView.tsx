import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import { FC, Fragment, useState } from 'react';
import { useParams } from 'react-router-dom';

import { useCompareResultWithScenarioQuery } from '@/entities/comparison';
import BaseLoadTestResultDetailsToolbarView from '@/widgets/results/load-test-results/BaseLoadTestResultDetailsToolbarView';
import UpdateScenarioSettingsModal from '@/widgets/scenarios/ui/modals/UpdateScenarioSettingsModal';

const CompareResultWithScenarioToolbarView: FC = () => {
  const { loadTestResultId } = useParams();
  const query = useCompareResultWithScenarioQuery(
    { loadTestResultId: Number(loadTestResultId) },
    { enabled: Boolean(loadTestResultId) }
  );
  const scenario = query.data?.compare.scenario;
  const [scenarioSettingsModal, setScenarioSettingsModal] = useState(false);

  const onScenarioSettings = () => setScenarioSettingsModal(true);

  return (
    <Fragment>
      <BaseLoadTestResultDetailsToolbarView
        title={scenario ? `Comparison with scenario ${scenario.name}` : 'Comparison with scenario'}
        actions={[{ icon: <SettingsOutlinedIcon />, onClick: onScenarioSettings, disabled: !scenario }]}
      />

      {scenario && (
        <UpdateScenarioSettingsModal
          modal={scenarioSettingsModal}
          setModal={setScenarioSettingsModal}
          scenarioId={scenario.id}
        />
      )}
    </Fragment>
  );
};

export default CompareResultWithScenarioToolbarView;
