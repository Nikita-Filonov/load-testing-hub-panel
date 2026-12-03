import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ServicesDrawer } from '@/widgets/services/ui/navigation/ServicesDrawer';

const ResultsPage = lazy(() => import('@/pages/results/ui/ResultsPage'));
const ResultDetailsPage = lazy(() => import('@/pages/results/ui/ResultDetailsPage'));
const CompareResultWithResultsPage = lazy(() => import('@/pages/results/ui/CompareResultWithResultsPage'));
const CompareResultWithAveragesPage = lazy(() => import('@/pages/results/ui/CompareResultWithAveragesPage'));
const CompareResultWithScenarioPage = lazy(() => import('@/pages/results/ui/CompareResultWithScenarioPage'));

export const ResultsRoutes = () => {
  return (
    <Routes>
      <Route element={<ServicesDrawer />}>
        <Route index element={<ResultsPage />} />
        <Route path={'/:loadTestResultId'} element={<ResultDetailsPage />} />
        <Route path={'/:loadTestResultId/compare-result-with-results'} element={<CompareResultWithResultsPage />} />
        <Route path={'/:loadTestResultId/compare-result-with-averages'} element={<CompareResultWithAveragesPage />} />
        <Route path={'/:loadTestResultId/compare-result-with-scenario'} element={<CompareResultWithScenarioPage />} />
      </Route>
    </Routes>
  );
};
