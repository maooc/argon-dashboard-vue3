import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BellFilled, MenuOutlined, UserOutlined, LogoutOutlined, AppstoreOutlined, MailOutlined, CreditCardOutlined, EnvironmentOutlined, ShopOutlined, SearchOutlined, MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons'
import { Dropdown, Menu, Avatar, Button, Popover, Input } from 'antd'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendarDays, faEnvelope, faCreditCard } from '@fortawesome/free-solid-svg-icons'
import { useDashboardStore } from 'modules/dashboard/store'
import { useAuthStore } from 'modules/auth/store'
import ltvLogo from '@/assets/images/ltv_logo.png'
import johnSnow from '@/assets/images/John_Snow.png'

const DefaultNav: React.FC = () => {
  const location = useLocation()
  const { isSBPin, isSBOpen, toggleMenu } = useDashboardStore()
  const { actLogout } = useAuthStore()
  const [isSearchOpen, setIsSearchOpen] = useState(true)
  const [clickIconBell, setClickIconBell] = useState(false)
  const [clickIconMenu, setClickIconMenu] = useState(false)

  const notificationMenu = (
    <Menu className="notification-popper">
      <Menu.Item key="header" className="!hover:bg-white">
        <div className="flex items-center w-full py-2.5 cursor-default">
          <span className="text-sm text-slate-400 font-semibold m-0">
            You have <strong className="text-primary">13</strong> notifications.
          </span>
        </div>
      </Menu.Item>
      {[1, 2, 3, 4, 5].map((index) => (
        <Menu.Item key={index} className="!py-3">
          <div className="flex flex-row items-center w-full py-2.75">
            <div className="flex w-auto">
              <Avatar size={48} src={johnSnow} />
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
              <p className="mb-0 text-sm leading-relaxed">Let's meet at Starbucks at 11:30. Wdyt?</p>
            </div>
          </div>
        </Menu.Item>
      ))}
      <Menu.Item key="footer" className="!hover:bg-white">
        <div className="flex items-center w-full py-2">
          <a href="#!" className="mx-auto text-center text-primary font-semibold text-medium">
            View all
          </a>
        </div>
      </Menu.Item>
    </Menu>
  )

  const quickMenuContent = (
    <div className="w-full m-0">
      <div className="flex flex-wrap w-full m-0">
        <a href="#!" className="flex flex-col w-2/6 py-3 text-center items-center content-center">
          <div className="flex h-13 w-14 content-center items-center text-center">
            <div className="mx-auto">
              <div className="transition-all p-3.4 hover:px-4.5 hover:py-4.4 duration-150 text-center inline-flex items-center justify-center rounded-full text-white bg-gradient-to-r from-[#f5365c] to-[#f56036]">
                <FontAwesomeIcon icon={faCalendarDays} className="text-lg" />
              </div>
            </div>
          </div>
          <span className="text-0.8125 text-white font-semibold mt-2.5">Calendar</span>
        </a>
        <a href="#!" className="flex flex-col w-2/6 py-3 text-center items-center content-center">
          <div className="flex h-13 w-14 content-center items-center text-center">
            <div className="mx-auto">
              <div className="transition-all p-3.4 hover:p-4.4 duration-150 text-center inline-flex items-center justify-center rounded-full text-white bg-gradient-to-r from-[#fb6340] to-[#fbb140]">
                <FontAwesomeIcon icon={faEnvelope} className="text-lg" />
              </div>
            </div>
          </div>
          <span className="text-0.8125 text-white font-semibold mt-2.5">Email</span>
        </a>
        <a href="#!" className="flex flex-col w-2/6 py-3 text-center items-center content-center">
          <div className="flex h-13 w-14 content-center items-center text-center">
            <div className="mx-auto">
              <div className="transition-all duration-150 px-4 py-3.4 hover:p-4.4 text-center inline-flex items-center justify-center rounded-full text-white bg-gradient-to-r from-[#11cdef] to-[#1171ef]">
                <FontAwesomeIcon icon={faCreditCard} className="text-lg" />
              </div>
            </div>
          </div>
          <span className="text-0.8125 text-white font-semibold mt-2.5">Payments</span>
        </a>
        <a href="#!" className="flex flex-col w-2/6 py-3 text-center items-center content-center">
          <div className="flex text-center items-center content-center h-13 w-13">
            <div className="transition-all duration-150 hover:h-13 hover:w-13 h-12 w-12 mx-auto text-center inline-flex items-center justify-center rounded-full text-white bg-gradient-to-r from-[#2dce89] to-[#2dcecc]">
              <AppstoreOutlined className="text-xl" />
            </div>
          </div>
          <span className="text-0.8125 text-white font-semibold mt-2.5">Reports</span>
        </a>
        <a href="#!" className="flex flex-col w-2/6 py-3 text-center items-center content-center">
          <div className="flex text-center items-center content-center h-13 w-13">
            <div className="transition-all duration-150 hover:h-13 hover:w-13 h-12 w-12 mx-auto text-center inline-flex items-center justify-center rounded-full text-white bg-gradient-to-r from-[#8965e0] to-[#bc65e0]">
              <EnvironmentOutlined className="text-xl" />
            </div>
          </div>
          <span className="text-0.8125 text-white font-semibold mt-3">Maps</span>
        </a>
        <a href="#!" className="flex flex-col w-2/6 py-3 text-center items-center content-center">
          <div className="flex text-center items-center content-center h-13 w-13">
            <div className="transition-all duration-150 hover:h-13 hover:w-13 h-12 w-12 mx-auto text-center inline-flex items-center justify-center rounded-full text-white bg-gradient-to-r from-[#ffd600] to-[#beff00]">
              <ShopOutlined className="text-xl" />
            </div>
          </div>
          <span className="text-0.8125 text-white font-semibold mt-3">Shop</span>
        </a>
      </div>
    </div>
  )

  const profileMenu = (
    <Menu>
      <Menu.Item key="welcome" className="!hover:bg-white">
        <div className="flex items-center w-full pt-1 cursor-default">
          <h6 className="truncate m-0 text-primary-dark">WELCOME!</h6>
        </div>
      </Menu.Item>
      <Menu.Item key="profile" className="!my-2">
        <Link to="/profile" className="flex flex-row items-center w-full h-6 mr-auto">
          <div className="flex w-auto">
            <UserOutlined className="text-lg" />
          </div>
          <div className="basis-0 grow w-full ml-4">
            <span className="mb-0 text-sm font-normal">My profile</span>
          </div>
        </Link>
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="logout" className="!mt-2" onClick={actLogout}>
        <div className="flex flex-row items-center w-full h-6">
          <div className="flex w-auto">
            <LogoutOutlined className="text-lg" />
          </div>
          <div className="basis-0 grow w-full ml-4">
            <span className="mb-0 text-sm font-normal">Logout</span>
          </div>
        </div>
      </Menu.Item>
    </Menu>
  )

  return (
    <div className="flex items-center bg-default border mx-0 py-2 px-3.25 pl-2.75 md:px-7.25 shadow-sm h-18.5 md:h-19.75 bg-indigo-410 border-indigo-410 border-b-slate-50/10">
      <div className="w-full items-center justify-between">
        <div className="w-full flex basis-auto items-center">
          <div
            className={`transition-all duration-300 mr-auto sm:mr-4 sm:transform-none sm:block overflow-hidden ${
              isSearchOpen ? 'w-0 sm:w-full' : 'w-full'
            }`}
          >
            <Input
              placeholder="Search"
              className="w-full"
              prefix={<SearchOutlined className="text-slate-50" />}
            />
          </div>
          <div
            className={`transition-all duration-300 flex flex-1 flex-row ml-0 md:ml-auto items-center mt-0 text-slate-50 gap-7.25 md:gap-7.5 ${
              !isSearchOpen ? 'w-0 overflow-hidden sm:flex' : 'w-full'
            }`}
          >
            <div className="relative inline-block lg:hidden text-white">
              <div className="flex items-center">
                {!isSBOpen ? (
                  <MenuUnfoldOutlined className="cursor-pointer text-xl" onClick={toggleMenu} />
                ) : (
                  <MenuFoldOutlined className="cursor-pointer text-xl" onClick={toggleMenu} />
                )}
              </div>
            </div>
            <div className="relative inline-block sm:hidden">
              <div className="flex items-center">
                {!isSBPin && isSearchOpen && (
                  <SearchOutlined
                    className="cursor-pointer text-slate-50 hover:text-slate-300"
                    onClick={() => setIsSearchOpen(false)}
                  />
                )}
              </div>
            </div>
            <div className="relative inline-block pt-1">
              <Dropdown
                overlay={notificationMenu}
                trigger={['click']}
                placement="bottomRight"
                onOpenChange={(open) => setClickIconBell(open)}
              >
                <BellFilled
                  className={`cursor-pointer w-4.5 h-4.5 text-slate-50 hover:text-slate-300 ${
                    clickIconBell ? 'text-slate-300' : ''
                  }`}
                />
              </Dropdown>
            </div>
            <div className="relative inline-block pt-1">
              <Popover
                content={quickMenuContent}
                trigger="click"
                placement="bottomRight"
                onOpenChange={(open) => setClickIconMenu(open)}
              >
                <MenuOutlined
                  className={`cursor-pointer w-4.5 h-4.5 text-slate-50 hover:text-slate-300 ${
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
            <Dropdown overlay={profileMenu} trigger={['click']} placement="bottomRight">
              <div className="flex flex-row items-center gap-1 md:gap-2 mb-1 cursor-pointer">
                <div className="pt-1">
                  <Avatar size={37} src={ltvLogo} />
                </div>
                <div className="hidden lg:block">
                  <span className="text-sm font-semibold text-slate-50 hover:text-slate-300 pt-1">
                    Admin
                  </span>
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
