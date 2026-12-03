import { FC, Fragment, PropsWithChildren, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AppRoutes } from '@/shared/lib/navigation/Routing';
import { useDispatch } from 'react-redux';
import { clearScenariosState } from '@/entities/scenario/model/Slice';
import { setService } from '@/entities/service/model/Slice';
import { INITIAL_SERVICES } from '@/entities/service/model/InitialState';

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
