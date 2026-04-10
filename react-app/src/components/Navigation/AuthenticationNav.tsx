import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MenuIcon, XIcon } from '@heroicons/react/24/outline'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { Dropdown, Menu } from 'antd'
import whiteLogo from '@/assets/images/white.png'
import blueLogo from '@/assets/images/blue.png'

const AuthenticationNav: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const mobileMenu = (
    <Menu className="min-w-[180px]">
      <Menu.Item key="logo" className="!p-0">
        <div className="inline-block whitespace-nowrap w-[121.75px] pb-2.5 px-4 py-2">
          <img className="h-9" alt="..." src={blueLogo} />
        </div>
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="links" className="!py-4">
        <div className="flex flex-col items-start gap-y-4 px-4">
          <Link to="/" className="text-default text-sm font-medium">
            Dashboard
          </Link>
          <Link to="/login" className="text-default text-sm font-medium">
            Login
          </Link>
          <Link to="/register" className="text-default text-sm font-medium">
            Register
          </Link>
        </div>
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="github" className="!py-4">
        <div className="flex flex-col items-start gap-y-4 px-4 w-full">
          <a
            href="https://github.com/ltv/fancy-dashboard-vue3"
            className="text-default font-medium flex items-center"
          >
            <FontAwesomeIcon icon={faGithub} className="w-3.5 h-3.5 pr-0.5" />
            <span className="ml-2">Github</span>
          </a>
        </div>
      </Menu.Item>
    </Menu>
  )

  return (
    <div className="container xl:max-w-5.75xl lg:max-w-4.5xl md:max-w-2.625xl sm:max-w-0.25xl w-full lg:h-14 h-10 flex flex-nowrap basis-auto justify-between items-center mx-auto lg:px-3.75">
      <div className="mr-9 pt-1.5">
        <Link className="inline-block py-2.5 whitespace-nowrap w-[101.45px]" to="/">
          <img className="h-7.5" alt="..." src={whiteLogo} />
        </Link>
      </div>
      <div className="relative inline-block lg:hidden w-11">
        <Dropdown overlay={mobileMenu} trigger={['click']} placement="bottomRight">
          <MenuIcon className="cursor-pointer h-8 w-8 text-secondary" />
        </Dropdown>
      </div>
      <div className="hidden basis-auto lg:flex items-center w-full">
        <div className="flex flex-row mr-auto items-center gap-11 md:h-10 lg:h-14">
          <div>
            <Link to="/" className="text-secondary text-sm hover:text-secondary-active font-normal">
              Dashboard
            </Link>
          </div>
          <div>
            <Link
              to="/login"
              className="text-secondary text-sm hover:text-secondary-active font-normal"
            >
              Login
            </Link>
          </div>
          <div>
            <Link
              to="/register"
              className="text-secondary text-sm hover:text-secondary-active font-normal"
            >
              Register
            </Link>
          </div>
        </div>
        <div className="flex flex-row items-center ml-auto gap-x-5.25 md:h-10 lg:h-14">
          <div>
            <a
              href="https://github.com/ltv/fancy-dashboard-vue3"
              className="text-secondary hover:text-secondary-active"
            >
              <FontAwesomeIcon icon={faGithub} className="w-4.25 h-4.25" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthenticationNav
