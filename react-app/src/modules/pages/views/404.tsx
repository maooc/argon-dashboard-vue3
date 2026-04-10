import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from 'antd'

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen pt-16 pb-12 flex flex-col bg-white">
      <main className="flex-grow flex flex-col justify-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex-shrink-0 flex justify-center">
          <Link to="/" className="inline-flex">
            <span className="sr-only">Argon Dashboard</span>
          </Link>
        </div>
        <div className="py-8">
          <div className="text-center">
            <p className="text-lg font-semibold text-indigo-600 uppercase tracking-wide">
              404 error
            </p>
            <h1 className="mt-2 text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
              Page not found.
            </h1>
            <p className="mt-2 text-base text-gray-500">
              Sorry, we couldn&apos;t find the page you&apos;re looking for.
            </p>
            <div className="mt-6">
              <Link to="/">
                <Button type="primary">Go back home</Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default NotFound
