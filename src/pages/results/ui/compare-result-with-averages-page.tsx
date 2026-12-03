import { MainLayout } from '@/shared/ui/layouts/main-layouts';
import { useParams } from 'react-router-dom';
import ResultsSummaryDetailsView from '@/widgets/results/load-test-results/load-test-result-details-view';
import { useState } from 'react';
import type { AnalyticsFilters } from '@/entities/analytics/types/results-analytics';
import { getDefaultAnalyticsEndDatetime, getDefaultAnalyticsStartDatetime } from '@/entities/analytics/lib/utils';
import CompareResultWithAveragesView from '@/widgets/compares/compare-result-with-averages/compare-result-with-averages-view';
import { CompareResultWithAveragesToolbarView } from '@/widgets/compares/compare-result-with-averages/compare-result-with-averages-toolbar-view';

type Params = {
  loadTestResultId: string;
};

const CompareResultWithAveragesPage = () => {
  const { loadTestResultId } = useParams<Params>();
  const [filters, setFilters] = useState<AnalyticsFilters>({
    endDatetime: getDefaultAnalyticsEndDatetime(),
    startDatetime: getDefaultAnalyticsStartDatetime()
  });

  if (!loadTestResultId) return null;
  const resultId = Number(loadTestResultId);
  return (
    <MainLayout>
      <CompareResultWithAveragesToolbarView filters={filters} setFilters={setFilters} />
      <ResultsSummaryDetailsView loadTestResultId={resultId} />
      <CompareResultWithAveragesView filters={filters} loadTestResultId={resultId} />
    </MainLayout>
  );
};

export default CompareResultWithAveragesPage;
