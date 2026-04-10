import React from 'react'
import { Card } from 'antd'

interface ImageFillCardProps {
  imgSrc?: string
  updateTime?: number
  children?: React.ReactNode
}

const ImageFillCard: React.FC<ImageFillCardProps> = ({
  imgSrc = 'https://picsum.photos/400/300',
  updateTime = 3,
  children,
}) => {
  return (
    <Card className="border-white" bodyStyle={{ padding: 0 }}>
      <div className="relative">
        <img alt="card" src={imgSrc} className="w-full h-48 object-cover" />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <p className="text-white text-sm">Last updated {updateTime} mins ago</p>
        </div>
      </div>
      <div className="p-4">
        <p className="text-muted">{children}</p>
      </div>
    </Card>
  )
}

export default ImageFillCard
