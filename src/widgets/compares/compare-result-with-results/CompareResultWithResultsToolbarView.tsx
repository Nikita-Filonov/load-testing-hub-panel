import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import { FC, Fragment, useState } from 'react';
import SelectLoadTestResultsModal from '@/widgets/results/ui/modals/LoadTestsResults/SelectLoadTestResultsModal';
import BaseLoadTestResultDetailsToolbarView from '@/widgets/results/load-test-results/BaseLoadTestResultDetailsToolbarView';

type CompareResultWithResultsToolbarViewProps = {
  compareWithLoadTestResults: number[];
  setCompareWithLoadTestResults: (results: number[]) => void;
};

export const CompareResultWithResultsToolbarView: FC<CompareResultWithResultsToolbarViewProps> = (props) => {
  const { compareWithLoadTestResults, setCompareWithLoadTestResults } = props;
  const [selectLoadTestResultsModal, setSelectLoadTestResultsModal] = useState(false);

  const onSelectLoadTestResults = () => setSelectLoadTestResultsModal(true);

  return (
    <Fragment>
      <BaseLoadTestResultDetailsToolbarView
        title={'Comparison with results'}
        actions={[
          {
            icon: <FormatListBulletedIcon />,
            onClick: onSelectLoadTestResults,
            badgeContent: compareWithLoadTestResults.length
          }
        ]}
      />

      <SelectLoadTestResultsModal
        modal={selectLoadTestResultsModal}
        setModal={setSelectLoadTestResultsModal}
        selectedLoadTestResults={compareWithLoadTestResults}
        onSelectLoadTestResults={setCompareWithLoadTestResults}
      />
    </Fragment>
  );
};
