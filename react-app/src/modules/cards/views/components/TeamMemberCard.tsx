import React from 'react'
import { Card, Avatar, Button } from 'antd'

interface TeamMemberCardProps {
  imgSrc?: string
  name?: string
  description?: string
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({
  imgSrc = 'https://joeschmoe.io/api/v1/random',
  name = 'John Doe',
  description = 'Software Engineer',
}) => {
  return (
    <Card className="border-white">
      <div className="flex items-center">
        <Avatar size={64} src={imgSrc} className="mr-4" />
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-1">{name}</h3>
          <p className="text-muted text-sm mb-2">{description}</p>
        </div>
        <Button type="primary" size="small">Add</Button>
      </div>
    </Card>
  )
}

export default TeamMemberCard
