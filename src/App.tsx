import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import AppRouter from './router'
import { Spin } from 'antd'

const App: React.FC = () => {
  const [isAppReady, setIsAppReady] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAppReady(true)
    }, 200)

    return () => clearTimeout(timer)
  }, [])

  if (!isAppReady) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-20">
        <Spin size="large" />
      </div>
    )
  }

  return <AppRouter />
}

export default App
