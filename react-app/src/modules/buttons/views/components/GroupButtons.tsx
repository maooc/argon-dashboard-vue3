import React from 'react'
import { Button, Space } from 'antd'

const GroupButtons: React.FC = () => {
  return (
    <Space direction="vertical">
      <Button.Group>
        <Button>Left</Button>
        <Button>Middle</Button>
        <Button>Right</Button>
      </Button.Group>
      <Button.Group>
        <Button type="primary">Left</Button>
        <Button type="primary">Middle</Button>
        <Button type="primary">Right</Button>
      </Button.Group>
    </Space>
  )
}

export default GroupButtons
