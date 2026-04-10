import React from 'react'
import { Card, Button } from 'antd'

interface SimpleCardProps {
  children?: React.ReactNode
}

const SimpleCard: React.FC<SimpleCardProps> = ({ children }) => {
  return (
    <Card title="Card title" className="border-white">
      <p className="text-muted mb-4">{children}</p>
      <Button type="primary">Go somewhere</Button>
    </Card>
  )
}

export default SimpleCard
