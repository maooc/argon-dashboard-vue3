import React from 'react'
import { NavLink } from 'react-router-dom'
import { HomeFilled } from '@ant-design/icons'

interface BreadCrumbProps {
  parentPath?: string
  title?: string
}

const BreadCrumb: React.FC<BreadCrumbProps> = ({ parentPath, title }) => {
  return (
    <ol className="flex flex-wrap list-none bg-transparent rounded p-0 mb-0 text-white">
      <li className="text-xs">
        <NavLink to="/" className="text-white hover:text-white/80 no-underline">
          <HomeFilled />
        </NavLink>
      </li>
      {parentPath && (
        <li className="text-xs flex items-center">
          <span className="mx-2 text-white/70">/</span>
          <span className="text-white/80">{parentPath}</span>
        </li>
      )}
      {title && (
        <li className="text-xs flex items-center">
          <span className="mx-2 text-white/70">/</span>
          <span className="text-white font-medium">{title}</span>
        </li>
      )}
    </ol>
  )
}

export default BreadCrumb
