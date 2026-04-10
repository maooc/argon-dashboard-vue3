import React, { useState, useContext } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { MenuIcon, MenuAlt1Icon, SearchCircleIcon } from '@heroicons/react/outline'
import { Dropdown, Avatar, Badge, Popover } from 'antd'
import {
  BellOutlined,
  AppstoreOutlined,
  UserOutlined,
  LogoutOutlined,
  CalendarOutlined,
  MailOutlined,
  CreditCardOutlined,
  FileTextOutlined,
  EnvironmentOutlined,
  ShopOutlined,
} from '@ant-design/icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import useStore from 'store'
import { RouteContext } from 'router/index.tsx'
import SearchBar from 'components/SearchBar'

const DefaultNav: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { meta } = useContext(RouteContext)
  const store = useStore()
  const [isSearchOpen, setIsSearchOpen] = useState(true)
  const [clickIconBell, setClickIconBell] = useState(false)
  const [clickIconMenu, setClickIconMenu] = useState(false)

  const { isSBPin, isSBOpen, toggleSBPin } = store.dashboard
  const { actLogout } = store.auth

  const handleMenuClick = () => {
    toggleSBPin()
  }

  const handleLogoutClick = () => {
    actLogout()
  }

  const notificationItems = Array.from({ length: 5 }).map((_, index) => ({
    key: `${index}`,
    label: (
      <div className="flex flex-row items-center w-full py-2.75">
        <div className="flex w-auto">
          <Avatar size={48} src="/src/assets/images/John_Snow.png" />
        </div>
        <div className="basis-0 grow w-full ml-4">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="mb-0">John Snow</h4>
            </div>
            <div className="text-right">
              <span className="text-90 font-normal text-gray-400">2 hrs ago</span>
            </div>
          </div>
          <p className="mb-0 text-sm leading-relaxed">
            Let's meet at Starbucks at 11:30. Wdyt?
          </p>
        </div>
      </div>
    ),
  }))

  const notificationMenu = {
    items: [
      {
        key: 'header',
        label: (
          <div className="flex items-center w-full py-2.5 cursor-default">
            <span className="text-sm text-slate-400 font-semibold m-0">
              You have <strong className="text-primary">13</strong> notifications.
            </span>
          </div>
        ),
        disabled: true,
      },
      ...notificationItems,
      {
        key: 'view-all',
        label: (
          <div className="flex items-center w-full py-2">
            <a href="#!" className="mx-auto text-center text-primary font-semibold text-medium">
              View all
            </a>
          </div>
        ),
      },
    ],
  }

  const profileMenu = {
    items: [
      {
        key: 'header',
        label: (
          <div className="flex items-center w-full pt-1 cursor-default">
            <h6 className="truncate m-0 text-primary-dark">WELCOME!</h6>
          </div>
        ),
        disabled: true,
      },
      {
        key: 'profile',
        label: (
          <div
            className="flex flex-row items-center w-full h-6 mr-auto"
            onClick={() => navigate('/profile')}
          >
            <div className="flex w-auto">
              <UserOutlined className="text-lg" />
            </div>
            <div className="basis-0 grow w-full ml-4">
              <span className="mb-0 text-sm font-normal">My profile</span>
            </div>
          </div>
        ),
      },
      {
        key: 'logout',
        label: (
          <div className="flex flex-row items-center w-full h-6" onClick={handleLogoutClick}>
            <div className="flex w-auto">
              <LogoutOutlined className="text-lg" />
            </div>
            <div className="basis-0 grow w-full ml-4">
              <span className="mb-0 text-sm font-normal">Logout</span>
            </div>
          </div>
        ),
      },
    ],
  }

  const appMenuContent = (
    <div className="w-full m-0">
      <div className="flex flex-wrap w-full m-0">
        <a href="#!" className="flex flex-col w-2/6 py-3 text-center items-center content-center">
          <div className="flex h-13 w-14 content-center items-center text-center">
            <div className="mx-auto">
              <FontAwesomeIcon
                className="transition-all p-3.4 hover:px-4.5 hover:py-4.4 duration-150 text-center inline-flex items-center justify-center rounded-full text-white bg-gradient-to-r from-[#f5365c] to-[#f56036]"
                icon="calendar-days"
                size="lg"
              />
            </div>
          </div>
          <span className="text-0.8125 text-white font-semibold mt-2.5">Calendar</span>
        </a>
        <a href="#!" className="flex flex-col w-2/6 py-3 text-center items-center content-center">
          <div className="flex h-13 w-14 content-center items-center text-center">
            <div className="mx-auto">
              <FontAwesomeIcon
                className="transition-all p-3.4 hover:p-4.4 duration-150 text-center inline-flex items-center justify-center rounded-full text-white bg-gradient-to-r from-[#fb6340] to-[#fbb140]"
                icon="envelope"
                size="lg"
              />
            </div>
          </div>
          <span className="text-0.8125 text-white font-semibold mt-2.5">Email</span>
        </a>
        <a href="#!" className="flex flex-col w-2/6 py-3 text-center items-center content-center">
          <div className="flex h-13 w-14 content-center items-center text-center">
            <div className="mx-auto">
              <FontAwesomeIcon
                className="transition-all duration-150 px-4 py-3.4 hover:p-4.4 text-center inline-flex items-center justify-center rounded-full text-white bg-gradient-to-r from-[#11cdef] to-[#1171ef]"
                icon="credit-card"
                size="lg"
              />
            </div>
          </div>
          <span className="text-0.8125 text-white font-semibold mt-2.5">Payments</span>
        </a>
        <a href="#!" className="flex flex-col w-2/6 py-3 text-center items-center content-center">
          <div className="flex text-center items-center content-center h-13 w-13">
            <div className="transition-all duration-150 hover:h-13 hover:w-13 h-12 w-12 mx-auto text-center inline-flex items-center justify-center rounded-full text-white bg-gradient-to-r from-[#2dce89] to-[#2dcecc]">
              <FileTextOutlined className="text-xl text-white" />
            </div>
          </div>
          <span className="text-0.8125 text-white font-semibold mt-2.5">Reports</span>
        </a>
        <a href="#!" className="flex flex-col w-2/6 py-3 text-center items-center content-center">
          <div className="flex text-center items-center content-center h-13 w-13">
            <div className="transition-all duration-150 hover:h-13 hover:w-13 h-12 w-12 mx-auto text-center inline-flex items-center justify-center rounded-full text-white bg-gradient-to-r from-[#8965e0] to-[#bc65e0]">
              <EnvironmentOutlined className="text-xl text-white" />
            </div>
          </div>
          <span className="text-0.8125 text-white font-semibold mt-3">Maps</span>
        </a>
        <a href="#!" className="flex flex-col w-2/6 py-3 text-center items-center content-center">
          <div className="flex text-center items-center content-center h-13 w-13">
            <div className="transition-all duration-150 hover:h-13 hover:w-13 h-12 w-12 mx-auto text-center inline-flex items-center justify-center rounded-full text-white bg-gradient-to-r from-[#ffd600] to-[#beff00]">
              <ShopOutlined className="text-xl text-white" />
            </div>
          </div>
          <span className="text-0.8125 text-white font-semibold mt-3">Shop</span>
        </a>
      </div>
    </div>
  )

  const navBgClass = !meta?.isDarkBackground
    ? 'bg-indigo-410 border-indigo-410 border-b-slate-50/10'
    : 'bg-default border-default border-b-cyan-30'

  const textColorClass = meta?.isDarkBackground ? 'text-dark-lighter hover:text-indigo-410' : 'text-slate-50 hover:text-slate-300'

  return (
    <div
      className={`flex items-center border mx-0 py-2 px-3.25 pl-2.75 md:px-7.25 shadow-sm h-18.5 md:h-19.75 ${navBgClass}`}
    >
      <div className="w-full items-center justify-between">
        <div className="w-full flex basis-auto items-center">
          <div
            className={`transition-all duration-300 mr-auto sm:mr-4 sm:transform-none sm:block overflow-hidden ${
              isSearchOpen ? 'w-full' : 'w-0 sm:w-full'
            }`}
          >
            <SearchBar onCloseSearch={() => setIsSearchOpen(true)} />
          </div>
          <div
            className={`transition-all duration-300 flex flex-1 flex-row ml-0 md:ml-auto items-center mt-0 text-slate-50 gap-7.25 md:gap-7.5 ${
              isSearchOpen ? 'w-full' : 'w-0 overflow-hidden sm:flex'
            }`}
          >
            <div className="relative inline-block lg:hidden text-white">
              <div className="flex items-center">
                {!isSBOpen ? (
                  <MenuIcon className="cursor-pointer h-6 w-6" onClick={handleMenuClick} />
                ) : (
                  <MenuAlt1Icon className="cursor-pointer h-6 w-6" onClick={handleMenuClick} />
                )}
              </div>
            </div>
            <div className="relative inline-block sm:hidden">
              <div className="flex items-center">
                {!isSBPin && isSearchOpen && (
                  <SearchCircleIcon
                    className={`cursor-pointer w-4.5 h-4.5 ${textColorClass}`}
                    onClick={() => setIsSearchOpen(false)}
                  />
                )}
              </div>
            </div>
            <div className="relative inline-block pt-1">
              <Dropdown
                menu={notificationMenu}
                placement="bottomRight"
                trigger={['click']}
                onOpenChange={(open) => setClickIconBell(open)}
              >
                <div>
                  <Badge count={13} size="small">
                    <BellOutlined
                      className={`cursor-pointer text-lg ${textColorClass} ${
                        clickIconBell ? 'text-slate-300' : ''
                      }`}
                    />
                  </Badge>
                </div>
              </Dropdown>
            </div>
            <div className="relative inline-block pt-1">
              <Popover
                placement="bottomRight"
                trigger="click"
                showArrow={false}
                content={appMenuContent}
                overlayClassName="menu-popper"
                onOpenChange={(open) => setClickIconMenu(open)}
              >
                <AppstoreOutlined
                  className={`cursor-pointer text-lg ${textColorClass} ${
                    clickIconMenu ? 'text-slate-300' : ''
                  }`}
                />
              </Popover>
            </div>
          </div>
          <div
            className={`flex flex-none flex-row ml-auto md:ml-0 pl-7.5 ${
              !isSearchOpen ? 'hidden sm:flex md:flex lg:flex' : ''
            }`}
          >
            <Dropdown menu={profileMenu} placement="bottomRight" trigger={['click']}>
              <div className="flex flex-row items-center gap-1 md:gap-2 mb-1 cursor-pointer">
                <div className="pt-1">
                  <Avatar size={37} src="/src/assets/images/ltv_logo.png" />
                </div>
                <div className="hidden lg:block">
                  <h4>
                    <span
                      className={`text-sm font-semibold ${meta?.isDarkBackground ? 'text-dark-lighter' : 'text-slate-50'} hover:text-slate-300 pt-1`}
                    >
                      Admin
                    </span>
                  </h4>
                </div>
              </div>
            </Dropdown>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DefaultNav
