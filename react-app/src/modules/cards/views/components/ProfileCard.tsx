import React from 'react'
import { Card, Avatar } from 'antd'

interface ProfileCardProps {
  avatarImg?: string
  backgroundImg?: string
  name?: string
  age?: number
  location?: string
  friends?: number
  photos?: number
  comments?: number
  job?: string
  degree?: string
}

const ProfileCard: React.FC<ProfileCardProps> = ({
  avatarImg = 'https://joeschmoe.io/api/v1/random',
  backgroundImg = 'https://picsum.photos/400/200',
  name = 'John Doe',
  age = 30,
  location = 'New York, USA',
  friends = 22,
  photos = 10,
  comments = 89,
}) => {
  return (
    <Card className="border-white overflow-hidden" bodyStyle={{ padding: 0 }}>
      <div className="relative h-32 bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImg})` }}>
        <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
          <Avatar size={96} src={avatarImg} className="border-4 border-white" />
        </div>
      </div>
      <div className="pt-14 pb-6 text-center">
        <h3 className="text-xl font-semibold mb-1">{name}</h3>
        <p className="text-muted text-sm mb-4">{age} years old, {location}</p>
        <div className="flex justify-center gap-8 border-t border-gray-100 pt-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-500">{friends}</div>
            <div className="text-muted text-sm">Friends</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-500">{photos}</div>
            <div className="text-muted text-sm">Photos</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-500">{comments}</div>
            <div className="text-muted text-sm">Comments</div>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default ProfileCard
