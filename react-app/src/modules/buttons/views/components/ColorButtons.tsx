import React from 'react'
import { Button, Space } from 'antd'

const ColorButtons: React.FC = () => {
  return (
    <Space wrap>
      <Button type="primary">Primary</Button>
      <Button type="default">Default</Button>
      <Button type="dashed">Dashed</Button>
      <Button type="text">Text</Button>
      <Button type="link">Link</Button>
      <Button danger>Danger</Button>
    </Space>
  )
}

export default ColorButtons
