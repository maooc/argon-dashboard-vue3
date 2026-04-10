import React, { useContext } from 'react'
import { useLocation, Outlet } from 'react-router-dom'
import Sidebar from 'components/Sidebar'
import Navigation from 'components/Navigation/DefaultNav'
import Footer from 'components/Footer'
import BreadCrumb from 'components/BreadCrumb'
import useStore from 'store'
import { RouteContext } from 'router/index.tsx'
import { Spin, Button } from 'antd'

const DefaultLayout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const location = useLocation()
  const { meta } = useContext(RouteContext)
  const store = useStore()

  const isSBPin = store.dashboard.isSBPin
  const loading = store.global.loading

  return (
    <div className="h-screen overflow-hidden flex bg-slate-20 w-full">
      {loading && (
        <div className="absolute inset-0 bg-white/80 z-50 flex items-center justify-center">
          <Spin size="large" />
        </div>
      )}
      <Sidebar />
      <div
        className={`main-content flex flex-col flex-1 w-full overflow-auto transition-all duration-300 ${
          !isSBPin ? 'ml-17' : 'ml-62.5 cursor-pointer lg:cursor-default'
        }`}
      >
        <Navigation />
        <div
          className={`w-full h-38 relative bg-transparent border-none ${
            !meta?.isDarkBackground ? 'bg-indigo-410' : ''
          }`}
        >
          {!meta?.isDarkBackground && (
            <div className="flex items-center py-5 mb-0 px-3.75 pr-3.5 md:px-7.25 md:pl-7.5 pt-6">
              <div className="w-full flex flex-wrap flex-row">
                <div className="flex w-1/2">
                  <div className="text-white text-xl font-semibold inline-block pt-px">
                    {meta?.title}
                  </div>
                  <div className="md:ml-7 hidden md:inline-block pt-1.5">
                    <BreadCrumb parentPath={meta?.parentPath} title={meta?.title} />
                  </div>
                </div>
                <div className="w-1/2 text-right pt-px pr-px">
                  <Button
                    size="small"
                    className="w-11.25 h-7 rounded font-semibold text-indigo-410 bg-white border-white hover:text-black hover:bg-white active:bg-slate-100 tracking-wide"
                  >
                    New
                  </Button>
                  <Button
                    size="small"
                    className="w-14 h-7 rounded font-semibold text-indigo-410 bg-white border-white hover:text-black hover:bg-white active:bg-slate-100 tracking-wide ml-2"
                  >
                    Filters
                  </Button>
                </div>
              </div>
            </div>
          )}
          <div className="p-3.75 md:p-7.25 min-h-[calc(100vh_-_216px)]">
            <Outlet />
          </div>
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default DefaultLayout
