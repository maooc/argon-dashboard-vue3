import React from 'react'
import { Outlet, useLocation, Link } from 'react-router-dom'
import { Card, Menu } from 'antd'
import {
  CursorClickIcon,
  BellIcon,
  ViewBoardsIcon,
  ViewGridIcon,
  DocumentTextIcon,
  CreditCardIcon,
  StarIcon,
} from '@heroicons/react/24/outline'

const ComponentLayout: React.FC = () => {
  const location = useLocation()

  const menuItems = [
    { key: 'buttons', label: 'Buttons', icon: <CursorClickIcon className="w-5" />, path: '/components/buttons' },
    { key: 'tags', label: 'Tags', icon: <CursorClickIcon className="w-5" />, path: '/components/tags' },
    { key: 'notifications', label: 'Notifications', icon: <BellIcon className="w-5" />, path: '/components/notifications' },
    { key: 'tables', label: 'Tables', icon: <ViewBoardsIcon className="w-5" />, path: '/components/tables' },
    { key: 'grid', label: 'Grid', icon: <ViewGridIcon className="w-5" />, path: '/components/grid' },
    { key: 'typography', label: 'Typography', icon: <DocumentTextIcon className="w-5" />, path: '/components/typography' },
    { key: 'cards', label: 'Cards', icon: <CreditCardIcon className="w-5" />, path: '/components/cards' },
    { key: 'icons', label: 'Icons', icon: <StarIcon className="w-5" />, path: '/components/icons' },
  ]

  const getCurrentKey = () => {
    const path = location.pathname
    const item = menuItems.find((item) => path.includes(item.key))
    return item ? item.key : 'buttons'
  }

  return (
    <div className="flex gap-6">
      <Card className="w-62 flex-shrink-0">
        <Menu
          mode="vertical"
          selectedKeys={[getCurrentKey()]}
          className="border-r-0"
        >
          {menuItems.map((item) => (
            <Menu.Item key={item.key} icon={item.icon}>
              <Link to={item.path}>{item.label}</Link>
            </Menu.Item>
          ))}
        </Menu>
      </Card>
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  )
}

export default ComponentLayout
