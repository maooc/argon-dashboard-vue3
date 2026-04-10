import React from 'react'
import { Alert, Space } from 'antd'
import { CheckCircleOutlined, InfoCircleOutlined, WarningOutlined, CloseCircleOutlined } from '@ant-design/icons'

const Alerts: React.FC = () => {
  return (
    <div className="w-full">
      <Space direction="vertical" className="w-full" size="middle">
        <Alert
          message="success alert"
          type="success"
          showIcon
          icon={<CheckCircleOutlined />}
          className="success"
        />
        <Alert
          message="info alert"
          type="info"
          showIcon
          icon={<InfoCircleOutlined />}
          className="info"
        />
        <Alert
          message="warning alert"
          type="warning"
          showIcon
          icon={<WarningOutlined />}
          className="warning"
        />
        <Alert
          message="error alert"
          type="error"
          showIcon
          icon={<CloseCircleOutlined />}
          className="danger"
        />
      </Space>
    </div>
  )
}

export default Alerts
