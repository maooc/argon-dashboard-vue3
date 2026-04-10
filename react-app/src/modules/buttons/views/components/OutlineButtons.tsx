import React from 'react'
import { Button, Space } from 'antd'

const OutlineButtons: React.FC = () => {
  return (
    <Space wrap>
      <Button type="primary" ghost>Primary</Button>
      <Button ghost>Default</Button>
      <Button type="dashed" ghost>Dashed</Button>
      <Button type="primary" danger ghost>Danger</Button>
    </Space>
  )
}

export default OutlineButtons
