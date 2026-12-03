import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppRoutes } from './Routing';
import { formatRouteTemplate, OnNavigateParams } from './Utils';

export const useAppNavigation = () => {
  const navigate = useNavigate();

  const goBack = () => navigate(-1);

  const onNavigate = useCallback(
    (to: AppRoutes, params: OnNavigateParams = {}) => {
      const route = formatRouteTemplate(to, params);

      navigate({ pathname: route, ...params });
    },
    [navigate]
  );

  return { goBack, onNavigate };
};
