import { FC, Fragment, PropsWithChildren, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AppRoutes } from '@/shared/routing';
import { useDispatch } from 'react-redux';
import { clearScenariosState } from '@/entities/scenario/model/slice';
import { setService } from '@/entities/service/model/slice';
import { INITIAL_SERVICES } from '@/entities/service/model/initial-state';

export const ServicesRoutesEffect: FC<PropsWithChildren> = ({ children }) => {
  const location = useLocation();
  const dispatch = useDispatch();

  useEffect(() => {
    if (location.pathname === AppRoutes.Services) {
      dispatch(setService(INITIAL_SERVICES.service));
      dispatch(clearScenariosState());
    }
  }, [dispatch, location.pathname]);

  return <Fragment>{children}</Fragment>;
};
