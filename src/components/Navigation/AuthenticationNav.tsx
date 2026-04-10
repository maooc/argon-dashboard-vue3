import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const AuthenticationNav: React.FC = () => {
  const location = useLocation()

  const navItems = [
    { name: 'Login', path: '/login' },
    { name: 'Register', path: '/register' },
  ]

  return (
    <nav className="relative flex flex-wrap items-center justify-between px-4 py-6">
      <div className="container mx-auto px-4 flex flex-wrap items-center justify-between">
        <NavLink
          to="/"
          className="text-sm font-bold leading-relaxed inline-flex items-center mr-4 py-2 whitespace-nowrap uppercase text-white"
        >
          Argon Dashboard React
        </NavLink>
        <ul className="flex flex-col pl-0 mb-0 list-none md:flex-row md:items-center">
          {navItems.map((item) => (
            <li key={item.name} className="nav-item">
              <NavLink
                to={item.path}
                className={`px-3 py-2 text-xs font-bold leading-snug uppercase rounded hover:opacity-75 ${
                  location.pathname === item.path
                    ? 'text-white bg-white/10'
                    : 'text-white/80'
                }`}
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default AuthenticationNav
