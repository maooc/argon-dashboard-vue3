import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShareAltOutlined, MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons'
import { Menu } from 'antd'
import { useDashboardStore } from 'modules/dashboard/store'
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
import blueLogo from '@/assets/images/blue.png'

interface MenuItem {
  key: string
  label: string
  icon?: React.ReactNode
  color?: string
  children?: MenuItem[]
}

const menuItems: MenuItem[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: <HomeIcon className="w-5" />,
    color: 'text-indigo-410',
  },
  {
    key: 'components',
    label: 'Components',
    icon: <SwatchIcon className="w-5" />,
    color: 'text-info',
    children: [
      { key: 'buttons', label: 'Buttons', icon: <CursorArrowRaysIcon className="w-5" />, color: 'text-danger-50' },
      { key: 'tags', label: 'Tags', icon: <CursorArrowRaysIcon className="w-5" />, color: 'text-primary' },
      { key: 'notifications', label: 'Notifications', icon: <BellIcon className="w-5" />, color: 'text-success-50' },
      { key: 'tables', label: 'Tables', icon: <TableCellsIcon className="w-5" />, color: 'text-indigo-410' },
      { key: 'grid', label: 'Grid', icon: <Squares2X2Icon className="w-5" />, color: 'text-info' },
      { key: 'typography', label: 'Typography', icon: <DocumentTextIcon className="w-5" />, color: 'text-yellow-310' },
      { key: 'cards', label: 'Cards', icon: <CreditCardIcon className="w-5" />, color: 'text-warning-50' },
      { key: 'icons', label: 'Icons', icon: <StarIcon className="w-5" />, color: 'text-red-410' },
    ],
  },
  {
    key: 'profile',
    label: 'Profile',
    icon: <UserIcon className="w-5" />,
    color: 'text-success-50',
  },
  {
    key: 'map',
    label: 'Map',
    icon: <MapPinIcon className="w-5" />,
    color: 'text-red-410',
  },
]

const getRoutePath = (key: string): string => {
  const routes: Record<string, string> = {
    dashboard: '/',
    buttons: '/components/buttons',
    tags: '/components/tags',
    notifications: '/components/notifications',
    tables: '/components/tables',
    grid: '/components/grid',
    typography: '/components/typography',
    cards: '/components/cards',
    icons: '/components/icons',
    profile: '/profile',
    map: '/map',
  }
  return routes[key] || '/'
}

const Sidebar: React.FC = () => {
  const location = useLocation()
  const { isSBPin, isSBOpen, setIsSBPin, setIsSBOpen, toggleMenu } = useDashboardStore()
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])
  const [openKeys, setOpenKeys] = useState<string[]>([])

  useEffect(() => {
    const path = location.pathname
    if (path === '/') {
      setSelectedKeys(['dashboard'])
      setOpenKeys([])
    } else if (path.includes('profile')) {
      setSelectedKeys(['profile'])
      setOpenKeys([])
    } else if (path.includes('map')) {
      setSelectedKeys(['map'])
      setOpenKeys([])
    } else if (path.includes('components')) {
      setOpenKeys(['components'])
      if (path.includes('buttons')) setSelectedKeys(['buttons'])
      else if (path.includes('tags')) setSelectedKeys(['tags'])
      else if (path.includes('notifications')) setSelectedKeys(['notifications'])
      else if (path.includes('tables')) setSelectedKeys(['tables'])
      else if (path.includes('grid')) setSelectedKeys(['grid'])
      else if (path.includes('typography')) setSelectedKeys(['typography'])
      else if (path.includes('cards')) setSelectedKeys(['cards'])
      else if (path.includes('icons')) setSelectedKeys(['icons'])
    }
  }, [location.pathname])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSBOpen(false)
        setIsSBPin(false)
      }
    }
    window.addEventListener('resize', handleResize)
    handleResize()
    return () => window.removeEventListener('resize', handleResize)
  }, [setIsSBOpen, setIsSBPin])

  const handleMouseEnter = () => {
    if (window.innerWidth > 1023) {
      setIsSBOpen(true)
    }
  }

  const handleMouseLeave = () => {
    if (window.innerWidth > 1023) {
      setIsSBOpen(false)
    }
  }

  const renderMenuItem = (item: MenuItem) => {
    if (item.children) {
      return {
        key: item.key,
        icon: <span className={item.color}>{item.icon}</span>,
        label: isSBOpen || isSBPin ? item.label : '',
        children: item.children.map((child) => ({
          key: child.key,
          icon: <span className={child.color}>{child.icon}</span>,
          label: (
            <Link to={getRoutePath(child.key)} className="text-dark-20 hover:text-gray-800">
              {child.label}
            </Link>
          ),
        })),
      }
    }
    return {
      key: item.key,
      icon: <span className={item.color}>{item.icon}</span>,
      label: (
        <Link to={getRoutePath(item.key)} className="text-dark-20 hover:text-gray-800">
          {isSBOpen || isSBPin ? item.label : ''}
        </Link>
      ),
    }
  }

  return (
    <aside
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`transition-all duration-300 fixed z-20 w-62.5 bg-white flex-shrink-0 overflow-hidden h-full items-center shadow-card ${
        !isSBOpen && !isSBPin ? 'hidden-aside w-17' : ''
      }`}
    >
      <div className="flex flex-col mx-auto items-stretch h-full">
        <small className="absolute pl-2 left-0 bottom-0 italic text-cyan-800">v1.0.0</small>
        <div className="h-19.5 flex items-center relative">
          {(isSBOpen || isSBPin) && (
            <Link
              className={`transition-opacity duration-300 opacity-1 p-6 block`}
              to="/"
            >
              <img src={blueLogo} className="max-h-8 max-w-full align-middle" alt="..." />
            </Link>
          )}
          <div className="ml-auto">
            <div className="lg:col-span-10 xl:col-span-10 flex">
              <div className="hidden lg:block flex-grow">
                <div className="flex items-center space-x-2 2xl:space-x-4 text-black px-6">
                  {!isSBPin ? (
                    <MenuUnfoldOutlined className="cursor-pointer text-xl" onClick={toggleMenu} />
                  ) : (
                    <MenuFoldOutlined className="cursor-pointer text-xl" onClick={toggleMenu} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-hidden">
          <Menu
            mode="inline"
            selectedKeys={selectedKeys}
            openKeys={openKeys}
            onOpenChange={(keys) => setOpenKeys(keys as string[])}
            className="border-r-0"
            inlineCollapsed={!isSBOpen && !isSBPin}
          >
            {menuItems.map(renderMenuItem)}
          </Menu>
          <div className="border-t border-cyan-30 my-2" />
          <div
            className={`pl-6.5 text-muted text-12.8 font-bold ${!isSBOpen && !isSBPin ? 'hidden' : ''}`}
          >
            DOCUMENTATION
          </div>
          <div className="relative mt-0 rounded-lg mx-2">
            <a
              href="https://github.com/ltv/fancy-dashboard-vue3"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-2 h-11.25 text-dark-20 hover:text-gray-800"
            >
              <ShareAltOutlined className="w-6 mx-auto text-dark-20" />
              {(isSBOpen || isSBPin) && (
                <span className="ml-3 text-sm font-normal text-dark-20">Getting started</span>
              )}
            </a>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
