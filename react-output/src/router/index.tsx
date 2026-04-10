import { createBrowserRouter, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useDashboardStore } from '../modules/dashboard/store';
import { routes } from './routes';
import { useAuthStore } from '../modules/auth/store';

// Route guard component
export const RouteGuard = ({ children, requiresAuth }: { children: React.ReactNode; requiresAuth?: boolean }) => {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();
  
  useEffect(() => {
    // Close sidebar on route change
    useDashboardStore.getState().setIsSBOpen(false);
  }, [location]);

  if (requiresAuth && !isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!requiresAuth && isAuthenticated && (location.pathname === '/login' || location.pathname === '/register')) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export const router = createBrowserRouter(
  routes.map(route => ({
    ...route,
    element: <RouteGuard requiresAuth={route.meta?.requiresAuth}>{route.element}</RouteGuard>,
    children: route.children?.map(child => ({
      ...child,
      element: <RouteGuard requiresAuth={child.meta?.requiresAuth}>{child.element}</RouteGuard>,
      children: child.children?.map(subChild => ({
        ...subChild,
        element: <RouteGuard requiresAuth={subChild.meta?.requiresAuth}>{subChild.element}</RouteGuard>,
      })),
    })),
  }))
);
