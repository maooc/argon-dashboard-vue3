import React from 'react'
import { Card, Avatar, Badge } from 'antd'

interface ContactCardProps {
  imgSrc?: string
  name?: string
  description?: string
  status?: string
}

const ContactCard: React.FC<ContactCardProps> = ({
  imgSrc = 'https://joeschmoe.io/api/v1/random',
  name = 'John Doe',
  description = 'Software Engineer',
  status = 'Active',
}) => {
  return (
    <Card className="border-white">
      <div className="flex items-center">
        <Badge dot color={status === 'Active' ? 'green' : 'red'} offset={[-5, 80]}>
          <Avatar size={80} src={imgSrc} className="mr-4" />
        </Badge>
        <div>
          <h3 className="text-lg font-semibold mb-1">{name}</h3>
          <p className="text-muted text-sm mb-2">{description}</p>
          <Badge status={status === 'Active' ? 'success' : 'error'} text={status} />
        </div>
      </div>
    </Card>
  )
}

export default ContactCard
