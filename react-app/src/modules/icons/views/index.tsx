import React from 'react'
import { Card, Button } from 'antd'
import * as Icons from '@heroicons/react/24/solid'

const IconsPage: React.FC = () => {
  const iconList = Object.keys(Icons).map((name) => ({
    name,
    Icon: Icons[name as keyof typeof Icons],
  }))

  return (
    <div className="w-full mx-auto lg:w-[70.25%] xl:w-[65.95%]">
      <div className="container mx-auto">
        <Card className="border-slate-100" bodyStyle={{ padding: '0px' }}>
          <div className="card-header px-6 py-5">
            <h3>Icons</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 grid-flow-row md:grid-cols-2 md:gap-x-7 lg:grid-cols-2 lg:gap-x-7 lg:gap-y-2 xl:grid-cols-4 xl:gap-x-7 xl:gap-y-0.5">
              {iconList.map(({ name, Icon }) => (
                <div key={name} className="block">
                  <Button className="icon-button">
                    <Icon className="w-6 h-6 text-indigo-410" />
                    <span>{name}</span>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default IconsPage
