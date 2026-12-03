import { useNavigate } from 'react-router-dom';
import { useServiceRouteId } from '@/entities/service/lib/use-service-route-id';
import { buildLoadTestResultURL, buildResultsURL } from './utils';
import { AppRoutes, buildRoute } from '@/shared/routing';

export const useLoadTestResultsNavigation = () => {
  const navigate = useNavigate();
  const serviceId = useServiceRouteId();

  const getResultsURL = (serviceId: number) => buildResultsURL(serviceId);

  const getLoadTestResultDetailsURL = (loadTestResultId: number) => buildLoadTestResultURL(loadTestResultId, serviceId);

  const getLoadTestResultDetailsRoute = (loadTestResultId: number): string => {
    return buildRoute(AppRoutes.ServiceResultDetails, { serviceId, loadTestResultId });
  };

  const navigateResults = (serviceId: number) => {
    navigate(buildRoute(AppRoutes.ServiceResults, { serviceId }));
  };

  const navigateResultDetails = (loadTestResultId: number) => {
    navigate(getLoadTestResultDetailsRoute(loadTestResultId));
  };

  const navigateCompareWithResults = (loadTestResultId: number) => {
    navigate(buildRoute(AppRoutes.ServiceCompareResultWithResults, { serviceId, loadTestResultId }));
  };

  const navigateCompareWithAverages = (loadTestResultId: number) => {
    navigate(buildRoute(AppRoutes.ServiceCompareResultWithAverages, { serviceId, loadTestResultId }));
  };

  const navigateCompareWithScenario = (loadTestResultId: number) => {
    navigate(buildRoute(AppRoutes.ServiceCompareResultWithScenario, { serviceId, loadTestResultId }));
  };

  return {
    getResultsURL,
    getLoadTestResultDetailsURL,
    getLoadTestResultDetailsRoute,
    navigateResults,
    navigateResultDetails,
    navigateCompareWithResults,
    navigateCompareWithAverages,
    navigateCompareWithScenario
  };
};
