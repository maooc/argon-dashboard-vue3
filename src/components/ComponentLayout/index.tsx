import React from 'react'
import { Outlet } from 'react-router-dom'

const ComponentLayout: React.FC = () => {
  return (
    <div className="component-layout">
      <Outlet />
    </div>
  )
}

export default ComponentLayout
