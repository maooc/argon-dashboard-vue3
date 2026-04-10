import React from 'react'
import { Card, Avatar, Progress } from 'antd'

const ProgressTrack: React.FC = () => {
  const customColors = [
    { color: '#fb6340', percentage: 60 },
    { color: '#f5365c', percentage: 80 },
    { color: '#11cdef', percentage: 85 },
    { color: '#2dce89', percentage: 100 },
  ]

  const projects = [
    {
      name: 'Argon Design System',
      percentage: 59,
      logo: 'https://via.placeholder.com/48',
    },
    {
      name: 'Angular Now UI Kit PRO',
      percentage: 100,
      logo: 'https://via.placeholder.com/48',
    },
    {
      name: 'Black Dashboard',
      percentage: 70,
      logo: 'https://via.placeholder.com/48',
    },
    {
      name: 'React Material Dashboard',
      percentage: 82,
      logo: 'https://via.placeholder.com/48',
    },
    {
      name: 'Vue Paper UI Kit PRO',
      percentage: 100,
      logo: 'https://via.placeholder.com/48',
    },
  ]

  const getProgressColor = (percentage: number) => {
    for (const item of customColors) {
      if (percentage <= item.percentage) {
        return item.color
      }
    }
    return '#2dce89'
  }

  return (
    <div className="w-full">
      <Card className="border-none">
        <div className="py-2 mb-4">
          <h3 className="cursor-auto mb-0 text-primary-dark">Progress track</h3>
        </div>
        <div className="flex flex-col -my-4">
          {projects.map((project, index) => (
            <div
              key={index}
              className="flex gap-7 progress items-center border-b border-b-light-10 py-5"
            >
              <div className="block flex-none h-12 w-12 overflow-hidden border-[0.2px] rounded-full">
                <Avatar size={48} src={project.logo} className="border-white border-0" />
              </div>
              <div className="flex-auto">
                <h5 className="mb-2">{project.name}</h5>
                <Progress
                  percent={project.percentage}
                  showInfo={false}
                  strokeColor={getProgressColor(project.percentage)}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default ProgressTrack
