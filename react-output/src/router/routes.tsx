import {
  HomeIcon,
  BellIcon,
  SwatchIcon,
  CursorArrowRaysIcon,
  DocumentTextIcon,
  MapPinIcon,
  StarIcon,
  UserIcon,
  Squares2X2Icon,
  TableCellsIcon,
  CreditCardIcon,
  HashtagIcon,
} from '@heroicons/react/24/outline';

// Layouts
import DefaultLayout from '../layouts/DefaultLayout';
import AuthLayout from '../layouts/AuthLayout';
import ComponentLayout from '../components/ComponentLayout';

// Views
import Dashboard from '../modules/dashboard/views';
import Login from '../modules/auth/views/Login';
import Register from '../modules/auth/views/Register';
import ForgotPassword from '../modules/auth/views/ForgotPassword';
import NotFound from '../modules/pages/views/404';
import Buttons from '../modules/buttons/views';
import Tags from '../modules/tags/views';
import Grid from '../modules/grid/views';
import Typography from '../modules/typography/views';
import Table from '../modules/table/views';
import Notification from '../modules/notification/views';
import Cards from '../modules/cards/views';
import Icons from '../modules/icons/views';
import Profile from '../modules/profile/views';
import Map from '../modules/map/views';

export interface RouteConfig {
  path: string;
  element: React.ReactNode;
  name?: string;
  meta?: {
    title?: string;
    icon?: any;
    color?: string;
    requiresAuth?: boolean;
    parentPath?: string;
    isDarkBackground?: boolean;
  };
  children?: RouteConfig[];
}

export const routes: RouteConfig[] = [
  {
    path: '/',
    element: <DefaultLayout />,
    children: [
      {
        path: '',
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
        path: 'components',
        element: <ComponentLayout />,
        name: 'Components',
        meta: {
          title: 'Components',
          icon: SwatchIcon,
          color: 'text-blue-500',
          requiresAuth: true,
          parentPath: 'Components',
        },
        children: [
          {
            path: 'buttons',
            element: <Buttons />,
            name: 'Buttons',
            meta: {
              title: 'Buttons',
              icon: CursorArrowRaysIcon,
              color: 'text-red-500',
              requiresAuth: true,
            },
          },
          {
            path: 'tags',
            element: <Tags />,
            name: 'Tags',
            meta: {
              title: 'Tags',
              icon: HashtagIcon,
              color: 'text-blue-500',
              requiresAuth: true,
            },
          },
          {
            path: 'notifications',
            element: <Notification />,
            name: 'Notifications',
            meta: {
              title: 'Notifications',
              icon: BellIcon,
              color: 'text-green-500',
              requiresAuth: true,
            },
          },
          {
            path: 'tables',
            element: <Table />,
            name: 'Tables',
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
            name: 'Grid',
            meta: {
              title: 'Grid',
              icon: Squares2X2Icon,
              color: 'text-blue-500',
              requiresAuth: true,
            },
          },
          {
            path: 'typography',
            element: <Typography />,
            name: 'Typography',
            meta: {
              title: 'Typography',
              icon: DocumentTextIcon,
              color: 'text-yellow-500',
              requiresAuth: true,
            },
          },
          {
            path: 'cards',
            element: <Cards />,
            name: 'Cards',
            meta: {
              title: 'Cards',
              icon: CreditCardIcon,
              color: 'text-yellow-500',
              requiresAuth: true,
            },
          },
          {
            path: 'icons',
            element: <Icons />,
            name: 'Icons',
            meta: {
              title: 'Icons',
              icon: StarIcon,
              color: 'text-red-500',
              requiresAuth: true,
            },
          },
        ],
      },
      {
        path: 'profile',
        element: <Profile />,
        name: 'Profile',
        meta: {
          title: 'Profile',
          icon: UserIcon,
          color: 'text-green-500',
          requiresAuth: true,
          parentPath: 'Home',
          isDarkBackground: true,
        },
      },
      {
        path: 'map',
        element: <Map />,
        name: 'Map',
        meta: {
          title: 'Map',
          icon: MapPinIcon,
          color: 'text-red-500',
          requiresAuth: true,
          parentPath: 'Home',
        },
      },
    ],
  },
  {
    path: '/login',
    element: <AuthLayout />,
    children: [
      {
        path: '',
        element: <Login />,
        name: 'Login',
        meta: { requiresAuth: false },
      },
    ],
  },
  {
    path: '/register',
    element: <AuthLayout />,
    children: [
      {
        path: '',
        element: <Register />,
        name: 'Register',
        meta: { requiresAuth: false },
      },
    ],
  },
  {
    path: '/forgot-password',
    element: <AuthLayout />,
    children: [
      {
        path: '',
        element: <ForgotPassword />,
        name: 'ForgotPassword',
        meta: { requiresAuth: false },
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
    name: 'NotFound',
    meta: { requiresAuth: false },
  },
];

export const getNavigationItems = () => {
  return routes
    .filter((route) => route.path === '/')
    .flatMap((route) => route.children || []);
};
