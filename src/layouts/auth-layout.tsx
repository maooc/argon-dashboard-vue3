import React from 'react'
import { Outlet } from 'react-router-dom'
import AuthNavigation from 'components/Navigation/AuthenticationNav'
import Footer from 'components/Footer'
import useStore from 'store'
import { Spin } from 'antd'

const AuthLayout: React.FC<{ children?: React.ReactNode }> = () => {
  const loading = useStore().global.loading

  return (
    <div className="relative w-full bg-default overflow-y-auto h-screen">
      {loading && (
        <div className="absolute inset-0 bg-white/80 z-50 flex items-center justify-center">
          <Spin size="large" />
        </div>
      )}
      <div className="relative">
        <div className="absolute w-full z-100 p-4 bg-transparent border-0">
          <AuthNavigation />
        </div>
        <div className="relative w-full">
          <Outlet />
        </div>
      </div>
      <div className="container relative xl:max-w-5.75xl lg:max-w-4.5xl md:max-w-2.625xl sm:max-w-0.25xl w-full py-13 lg:pb-4.5 mx-auto px-4">
        <Footer />
      </div>
    </div>
  )
}

export default AuthLayout
