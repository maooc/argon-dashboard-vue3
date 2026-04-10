import { RouteObject } from 'react-router-dom'
import {
  HomeIcon,
  BellIcon,
  SwatchIcon,
  CursorArrowRaysIcon,
  DocumentTextIcon,
  MapPinIcon,
  StarIcon,
  UserIcon,
  TableCellsIcon,
  Squares2X2Icon,
} from '@heroicons/react/24/outline'
import { CreditCardIcon } from '@heroicons/react/24/solid'

import Dashboard from 'modules/dashboard/views'
import Table from 'modules/table/views'
import Grid from 'modules/grid/views'
import Notification from 'modules/notification/views'
import Button from 'modules/buttons/views'
import Tags from 'modules/tags/views'
import Typography from 'modules/typography/views'
import Card from 'modules/cards/views'
import Icons from 'modules/icons/views'
import Profile from 'modules/profile/views'
import Map from 'modules/map/views'
import Login from 'modules/auth/views/login'
import Register from 'modules/auth/views/register'
import ForgotPassword from 'modules/auth/views/forgot-password'
import NotFound from 'modules/pages/views/404'
import ComponentLayout from 'components/ComponentLayout'
import DefaultLayout from 'layouts/default-layout'
import AuthLayout from 'layouts/auth-layout'
import ProtectedRoute from 'components/ProtectedRoute'

export interface RouteMeta {
  title?: string
  icon?: React.ComponentType<{ className?: string }>
  color?: string
  requiresAuth?: boolean
  parentPath?: string
  isDarkBackground?: boolean
}

export interface AppRouteObject {
  path?: string
  index?: boolean
  element?: React.ReactNode
  children?: AppRouteObject[]
  meta?: RouteMeta
}

const routes: AppRouteObject[] = [
  {
    path: '/',
    element: (
      <ProtectedRoute requiresAuth={true}>
        <DefaultLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
        meta: {
          title: 'Dashboard',
          icon: HomeIcon,
          color: 'text-indigo-410',
          requiresAuth: true,
          parentPath: 'Home',
        },
      },
      {
        path: 'components',
        element: <ComponentLayout />,
        meta: {
          title: 'Components',
          icon: SwatchIcon,
          color: 'text-info',
          requiresAuth: true,
          parentPath: 'Components',
        },
        children: [
          {
            path: 'buttons',
            element: <Button />,
            meta: {
              title: 'Buttons',
              icon: CursorArrowRaysIcon,
              color: 'text-danger-50',
              requiresAuth: true,
            },
          },
          {
            path: 'tags',
            element: <Tags />,
            meta: {
              title: 'Tags',
              icon: CursorArrowRaysIcon,
              color: 'text-primary',
              requiresAuth: true,
            },
          },
          {
            path: 'notifications',
            element: <Notification />,
            meta: {
              title: 'Notifications',
              icon: BellIcon,
              color: 'text-success-50',
              requiresAuth: true,
            },
          },
          {
            path: 'tables',
            element: <Table />,
            meta: {
              title: 'Tables',
              icon: TableCellsIcon,
              color: 'text-indigo-410',
              requiresAuth: true,
            },
          },
          {
            path: 'grid',
            element: <Grid />,
            meta: {
              title: 'Grid',
              icon: Squares2X2Icon,
              color: 'text-info',
              requiresAuth: true,
            },
          },
          {
            path: 'typography',
            element: <Typography />,
            meta: {
              title: 'Typography',
              icon: DocumentTextIcon,
              color: 'text-yellow-310',
              requiresAuth: true,
            },
          },
          {
            path: 'cards',
            element: <Card />,
            meta: {
              title: 'Cards',
              icon: CreditCardIcon,
              color: 'text-warning-50',
              requiresAuth: true,
            },
          },
          {
            path: 'icons',
            element: <Icons />,
            meta: {
              title: 'Icons',
              icon: StarIcon,
              color: 'text-red-410',
              requiresAuth: true,
            },
          },
        ],
      },
      {
        path: 'profile',
        element: <Profile />,
        meta: {
          title: 'Profile',
          icon: UserIcon,
          color: 'text-success-50',
          requiresAuth: true,
          parentPath: 'Home',
        },
      },
      {
        path: 'map',
        element: <Map />,
        meta: {
          title: 'Map',
          icon: MapPinIcon,
          color: 'text-red-410',
          requiresAuth: true,
          parentPath: 'Home',
        },
      },
    ],
  },
  {
    path: '/',
    element: (
      <ProtectedRoute requiresAuth={false}>
        <AuthLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'login',
        element: <Login />,
        meta: {
          requiresAuth: false,
        },
      },
      {
        path: 'register',
        element: <Register />,
        meta: {
          requiresAuth: false,
        },
      },
      {
        path: 'forgot-password',
        element: <ForgotPassword />,
        meta: {
          requiresAuth: false,
        },
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
    meta: {
      requiresAuth: false,
    },
  },
]

export default routes
