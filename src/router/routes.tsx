import React from 'react'
import {
  BellIcon,
  ColorSwatchIcon,
  CursorClickIcon,
  DocumentTextIcon,
  HomeIcon,
  LocationMarkerIcon,
  StarIcon,
  UserIcon,
  ViewBoardsIcon,
  ViewGridIcon,
} from '@heroicons/react/outline'
import { CreditCardIcon } from '@heroicons/react/solid'

import Login from 'modules/auth/views/login'
import Register from 'modules/auth/views/register'
import ForgotPassword from 'modules/auth/views/forgot-password'
import NotFound from 'modules/pages/views/404'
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
import ComponentLayout from 'components/ComponentLayout'

export interface RouteMeta {
  title: string
  icon?: React.ComponentType<any>
  color?: string
  requiresAuth: boolean
  parentPath?: string
  isDarkBackground?: boolean
}

export interface RouteConfig {
  path: string
  element: React.ReactElement
  name: string
  meta: RouteMeta
  children?: RouteConfig[]
}

const routes: RouteConfig[] = [
  {
    path: '/',
    element: <Dashboard />,
    name: 'Dashboard',
    meta: {
      title: 'Dashboard',
      icon: HomeIcon,
      color: 'text-indigo-410',
      requiresAuth: true,
      parentPath: 'Home',
    },
  },
  {
    path: '/components',
    element: <ComponentLayout />,
    name: 'Components',
    meta: {
      title: 'Components',
      icon: ColorSwatchIcon,
      color: 'text-info',
      requiresAuth: true,
      parentPath: 'Components',
    },
    children: [
      {
        path: '/components/buttons',
        element: <Button />,
        name: 'Buttons',
        meta: {
          title: 'Buttons',
          icon: CursorClickIcon,
          color: 'text-danger-50',
          requiresAuth: true,
        },
      },
      {
        path: '/components/tags',
        element: <Tags />,
        name: 'Tags',
        meta: {
          title: 'Tags',
          icon: CursorClickIcon,
          color: 'text-primary',
          requiresAuth: true,
        },
      },
      {
        path: '/components/notifications',
        element: <Notification />,
        name: 'Notifications',
        meta: {
          title: 'Notifications',
          icon: BellIcon,
          color: 'text-success-50',
          requiresAuth: true,
        },
      },
      {
        path: '/components/tables',
        element: <Table />,
        name: 'Tables',
        meta: {
          title: 'Tables',
          icon: ViewBoardsIcon,
          color: 'text-indigo-410',
          requiresAuth: true,
        },
      },
      {
        path: '/components/grid',
        element: <Grid />,
        name: 'Grid',
        meta: {
          title: 'Grid',
          icon: ViewGridIcon,
          color: 'text-info',
          requiresAuth: true,
        },
      },
      {
        path: '/components/typography',
        element: <Typography />,
        name: 'Typography',
        meta: {
          title: 'Typography',
          icon: DocumentTextIcon,
          color: 'text-yellow-310',
          requiresAuth: true,
        },
      },
      {
        path: '/components/cards',
        element: <Card />,
        name: 'Cards',
        meta: {
          title: 'Cards',
          icon: CreditCardIcon,
          color: 'text-warning-50',
          requiresAuth: true,
        },
      },
      {
        path: '/components/icons',
        element: <Icons />,
        name: 'Icons',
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
    path: '/profile',
    element: <Profile />,
    name: 'Profile',
    meta: {
      title: 'Profile',
      icon: UserIcon,
      color: 'text-success-50',
      requiresAuth: true,
      parentPath: 'Home',
    },
  },
  {
    path: '/map',
    element: <Map />,
    name: 'Map',
    meta: {
      title: 'Map',
      icon: LocationMarkerIcon,
      color: 'text-red-410',
      requiresAuth: true,
      parentPath: 'Home',
    },
  },
  {
    path: '/register',
    element: <Register />,
    name: 'register',
    meta: {
      requiresAuth: false,
      title: 'Register',
    },
  },
  {
    path: '/forgot-password',
    element: <ForgotPassword />,
    name: 'forgot-password',
    meta: {
      requiresAuth: false,
      title: 'Forgot Password',
    },
  },
  {
    path: '/login',
    element: <Login />,
    name: 'login',
    meta: {
      requiresAuth: false,
      title: 'Login',
    },
  },
  {
    path: '*',
    element: <NotFound />,
    name: 'NotFound',
    meta: {
      requiresAuth: false,
      title: 'Not Found',
    },
  },
]

export default routes
