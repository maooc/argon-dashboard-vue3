import { createBrowserRouter, useLocation, RouteObject } from 'react-router-dom'
import routes, { AppRouteObject } from './routes'

function convertToRouteObject(routes: AppRouteObject[]): RouteObject[] {
  return routes.map((route) => {
    const routeObject: RouteObject = {
      path: route.path,
      element: route.element,
      children: route.children ? convertToRouteObject(route.children) : undefined,
    }
    if (route.index) {
      routeObject.index = true
    }
    return routeObject
  })
}

export const router = createBrowserRouter(convertToRouteObject(routes))

export const useCurrentRoute = () => {
  const location = useLocation()
  return location
}

export { routes }
