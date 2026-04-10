import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from 'modules/auth/store'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiresAuth?: boolean
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiresAuth = true }) => {
  const { isAuthenticated } = useAuthStore()
  const location = useLocation()

  if (requiresAuth && !isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (!requiresAuth && isAuthenticated) {
    const from = (location.state as any)?.from?.pathname || '/'
    return <Navigate to={from} replace />
  }

  return <>{children}</>
}

export default ProtectedRoute
