import React from 'react'
import { Button, Space } from 'antd'

const SizeButtons: React.FC = () => {
  return (
    <Space direction="vertical">
      <Space>
        <Button type="primary" size="large">Large</Button>
        <Button type="primary">Default</Button>
        <Button type="primary" size="small">Small</Button>
      </Space>
    </Space>
  )
}

export default SizeButtons
