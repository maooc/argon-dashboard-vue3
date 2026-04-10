import React from 'react'
import { Routes, Route, Navigate, useLocation, matchPath } from 'react-router-dom'
import routes from './routes'
import type { RouteConfig } from './routes'
import DefaultLayout from 'layouts/default-layout'
import AuthLayout from 'layouts/auth-layout'
import { useAuthStore } from 'modules/auth/store'

interface RouteContextType {
  meta: RouteConfig['meta'] | null
}

export const RouteContext = React.createContext<RouteContextType>({ meta: null })

const RequireAuth: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}

const AppRouter: React.FC = () => {
  const location = useLocation()

  const findRouteMeta = (path: string): RouteConfig['meta'] | null => {
    for (const route of routes) {
      if (matchPath({ path: route.path, caseSensitive: false }, path)) {
        return route.meta
      }
      if (route.children) {
        for (const child of route.children) {
          if (matchPath({ path: child.path, caseSensitive: false }, path)) {
            return child.meta
          }
        }
      }
    }
    return null
  }

  const meta = findRouteMeta(location.pathname)
  const requiresAuth = meta?.requiresAuth ?? true

  const Layout = requiresAuth ? DefaultLayout : AuthLayout

  return (
    <RouteContext.Provider value={{ meta }}>
      <Layout>
        <Routes>
          {routes.map((route) => {
            const element = route.meta.requiresAuth ? (
              <RequireAuth key={route.name}>{route.element}</RequireAuth>
            ) : (
              route.element
            )

            if (route.children) {
              return (
                <Route key={route.name} path={route.path}>
                  <Route index element={element} />
                  {route.children.map((child) => (
                    <Route
                      key={child.name}
                      path={child.path}
                      element={
                        child.meta.requiresAuth ? (
                          <RequireAuth>{child.element}</RequireAuth>
                        ) : (
                          child.element
                        )
                      }
                    />
                  ))}
                </Route>
              )
            }

            return <Route key={route.name} path={route.path} element={element} />
          })}
        </Routes>
      </Layout>
    </RouteContext.Provider>
  )
}

export default AppRouter
