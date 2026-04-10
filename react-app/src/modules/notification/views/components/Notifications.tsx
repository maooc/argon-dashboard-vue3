import React from 'react'
import { notification, Button, Space } from 'antd'
import { LikeOutlined } from '@ant-design/icons'

const Notifications: React.FC = () => {
  const openNotification = (type: 'success' | 'info' | 'warning' | 'error', className: string) => {
    notification[type]({
      message: (
        <div>
          <p className="message-header font-semibold">Notify</p>
          <p className="message-footer text-gray-500">
            Turning standard alerts into awesome notifications
          </p>
        </div>
      ),
      icon: <LikeOutlined className="text-white" />,
      className: className,
      placement: 'topRight',
    })
  }

  return (
    <div className="w-full">
      <Space wrap>
        <Button onClick={() => openNotification('success', 'default')}>Default</Button>
        <Button type="primary" onClick={() => openNotification('success', 'success')}>
          Success
        </Button>
        <Button onClick={() => openNotification('info', 'info')}>Info</Button>
        <Button onClick={() => openNotification('warning', 'warning')}>Warning</Button>
        <Button danger onClick={() => openNotification('error', 'danger')}>
          Danger
        </Button>
      </Space>
    </div>
  )
}

export default Notifications
