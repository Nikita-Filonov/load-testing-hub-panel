import { AppRoutes } from '@/shared/lib/navigation/Routing';
import { Navigate } from 'react-router-dom';

export const ServicesRedirect = () => <Navigate to={AppRoutes.Services} />;
