import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from 'components/Sidebar'
import Navigation from 'components/Navigation/DefaultNav'
import Footer from 'components/Footer'
import BreadCrumb from 'components/BreadCrumb'
import { useDashboardStore } from 'modules/dashboard/store'
import { Spin } from 'antd'

const DefaultLayout: React.FC = () => {
  const location = useLocation()
  const { isSBPin } = useDashboardStore()
  const loading = false

  const getCurrentTitle = () => {
    const path = location.pathname
    if (path === '/') return 'Dashboard'
    if (path.includes('profile')) return 'Profile'
    if (path.includes('map')) return 'Map'
    if (path.includes('buttons')) return 'Buttons'
    if (path.includes('tags')) return 'Tags'
    if (path.includes('notifications')) return 'Notifications'
    if (path.includes('tables')) return 'Tables'
    if (path.includes('grid')) return 'Grid'
    if (path.includes('typography')) return 'Typography'
    if (path.includes('cards')) return 'Cards'
    if (path.includes('icons')) return 'Icons'
    return 'Dashboard'
  }

  const getParentPath = () => {
    const path = location.pathname
    if (path.includes('components')) return 'Components'
    return 'Home'
  }

  return (
    <Spin spinning={loading} className="h-screen overflow-hidden flex bg-slate-20 w-full">
      <div className="h-screen overflow-hidden flex bg-slate-20 w-full">
        <Sidebar />
        <div
          className={`main-content flex flex-col flex-1 w-full overflow-auto ${
            !isSBPin ? ' ml-17 ' : 'ml-62.5 cursor-pointer lg:cursor-default'
          }`}
        >
          <Navigation />
          <div className="w-full h-38 relative bg-transparent border-none bg-indigo-410">
            <div className="flex items-center py-5 mb-0 px-3.75 pr-3.5 md:px-7.25 md:pl-7.5 pt-6">
              <div className="w-full flex flex-wrap flex-row">
                <div className="flex w-1/2">
                  <div className="text-white text-xl font-semibold inline-block pt-px">
                    {getCurrentTitle()}
                  </div>
                  <div className="md:ml-7 hidden md:inline-block pt-1.5">
                    <BreadCrumb parentPath={getParentPath()} title={getCurrentTitle()} />
                  </div>
                </div>
                <div className="w-1/2 text-right pt-px pr-px">
                  <button className="w-11.25 h-7 rounded font-semibold text-indigo-410 bg-white border-white hover:text-black hover:bg-white active:bg-slate-100 tracking-wide text-sm mr-2">
                    New
                  </button>
                  <button className="w-14 h-7 rounded font-semibold text-indigo-410 bg-white border-white hover:text-black hover:bg-white active:bg-slate-100 tracking-wide text-sm">
                    Filters
                  </button>
                </div>
              </div>
            </div>
            <div className="p-3.75 md:p-7.25 min-h-[calc(100vh_-_216px)]">
              <Outlet />
            </div>
            <Footer />
          </div>
        </div>
      </div>
    </Spin>
  )
}

export default DefaultLayout
