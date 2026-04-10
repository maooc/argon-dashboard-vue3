import React from 'react'

const WelcomeLabel: React.FC = () => {
  return (
    <div className="w-full">
      <h1 className="text-white font-semibold">Welcome to Argon Dashboard React.</h1>
      <p className="text-light mt-4 mb-0">
        Log in and see how you can save more than 150 hours of work with CRUDs for managing: #users,
        #roles, #items, #categories, #tags and more.
      </p>
    </div>
  )
}

export default WelcomeLabel
