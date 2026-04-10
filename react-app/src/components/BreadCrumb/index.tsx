import React from 'react'

interface BreadCrumbProps {
  parentPath?: string
  title?: string
}

const BreadCrumb: React.FC<BreadCrumbProps> = ({ parentPath, title }) => {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 text-sm">
        <li>
          <span className="text-slate-50/80 hover:text-slate-50">{parentPath}</span>
        </li>
        <li className="text-slate-50/50">/</li>
        <li>
          <span className="text-slate-50 font-semibold">{title}</span>
        </li>
      </ol>
    </nav>
  )
}

export default BreadCrumb
