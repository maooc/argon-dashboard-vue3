import React from 'react'
import { NavLink, Navigate } from 'react-router-dom'
import useStore from 'store'
import SplitBackground from './components/SplitBackground'
import ForgotPasswordForm from './components/ForgotPasswordForm'

const ForgotPassword: React.FC = () => {
  const isAuthenticated = useStore().auth.isAuthenticated

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return (
    <div>
      <div className="relative w-full bg-gradient-to-r from-indigo-410 to-indigo-450 py-24 lg:py-32 lg:pt-40">
        <div className="container xl:max-w-5.75xl lg:max-w-4.5xl md:max-w-2.625xl sm:max-w-0.25xl w-full mx-auto px-3.75">
          <div className="text-center mb-12">
            <div className="flex flex-wrap -mx-3.75 justify-center px-3.75">
              <div className="md:flex-9 md:max-w-9/12 lg:flex-8 lg:max-w-2/3">
                <h1 className="text-white font-semibold">Recover your password</h1>
                <p className="text-light mt-4 mb-0">
                  You will receive an email with a verification link to reset your password.
                </p>
              </div>
            </div>
          </div>
        </div>
        <SplitBackground />
      </div>
      <div className="container relative xl:max-w-5.75xl lg:max-w-4.5xl md:max-w-2.625xl sm:max-w-0.25xl w-full mx-auto px-3.75 pb-12">
        <div className="relative lg:max-w-5/12 md:max-w-7/12 w-full mx-auto md:px-2 -mt-32">
          <ForgotPasswordForm />
          <div className="flex pt-8 justify-center">
            <div className="text-sm">
              <NavLink to="/login" className="text-primary font-normal hover:text-primary/80">
                Back to Login
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
