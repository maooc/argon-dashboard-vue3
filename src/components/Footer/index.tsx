import React from 'react'
import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Footer: React.FC = () => {
  return (
    <footer className="relative py-6 md:py-6 block">
      <div className="container mx-auto px-3.75 md:px-7.25">
        <div className="flex flex-wrap items-center justify-center md:justify-between">
          <div className="text-center text-slate-400 text-xs md:text-sm font-semibold py-1">
            © 2026{' '}
            <NavLink
              to="/"
              className="text-slate-400 hover:text-slate-600 no-underline hover:underline"
            >
              Argon Dashboard React
            </NavLink>
            . Made with{' '}
            <FontAwesomeIcon icon="heart" className="text-red-500 mx-1" /> for a better web.
          </div>
          <div className="w-full lg:w-auto py-2">
            <ul className="nav lg:justify-end flex flex-wrap list-none pl-0 mb-0 justify-center">
              <li>
                <NavLink
                  to="/"
                  className="text-xs text-slate-400 hover:text-slate-600 font-semibold block py-1 px-3 no-underline hover:underline"
                >
                  Creative Tim
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/"
                  className="text-xs text-slate-400 hover:text-slate-600 font-semibold block py-1 px-3 no-underline hover:underline"
                >
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/"
                  className="text-xs text-slate-400 hover:text-slate-600 font-semibold block py-1 px-3 no-underline hover:underline"
                >
                  Blog
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/"
                  className="text-xs text-slate-400 hover:text-slate-600 font-semibold block py-1 px-3 no-underline hover:underline"
                >
                  MIT License
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
