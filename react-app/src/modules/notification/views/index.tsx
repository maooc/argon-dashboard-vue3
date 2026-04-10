import React from 'react'
import { Card } from 'antd'
import Alerts from './components/Alerts'
import Modals from './components/Modals'
import Notifications from './components/Notifications'

const Notification: React.FC = () => {
  return (
    <div className="w-full block mx-auto h-auto lg:max-w-2/3">
      <Card title="Alerts" className="mb-7.5 border-none">
        <Alerts />
      </Card>

      <Card title="Modals" className="mb-7.5 border-none">
        <Modals />
      </Card>

      <Card title="Notifications" className="mb-7.5 border-none">
        <Notifications />
      </Card>
    </div>
  )
}

export default Notification
