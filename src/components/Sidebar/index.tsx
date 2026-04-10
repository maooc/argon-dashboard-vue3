import React, { useState, useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import routes from 'router/routes'
import type { RouteConfig } from 'router/routes'
import { MenuIcon, MenuAlt1Icon } from '@heroicons/react/outline'
import useStore from 'store'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const menuItems = routes.filter((r) => r.meta.icon) as (RouteConfig & { children?: RouteConfig[] })[]

const checkIsMobile = () => {
  if (typeof window !== 'undefined') {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    )
  }
  return false
}

const Sidebar: React.FC = () => {
  const location = useLocation()
  const store = useStore()
  const targetRef = useRef<HTMLDivElement>(null)
  const version = '1.0.0'
  const documentHref = '#'
  const isMobile = checkIsMobile()

  const { isSBPin, isSBOpen, setIsSBPin, setIsSBOpen } = store.dashboard

  useEffect(() => {
    const handleOnResize = () => {
      if (window.innerWidth < 1024) {
        setIsSBOpen(false)
        setIsSBPin(false)
      }
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (targetRef.current && !targetRef.current.contains(event.target as Node)) {
        if (window.innerWidth < 1024) {
          setIsSBOpen(false)
        }
      }
    }

    if (isMobile || window.innerWidth < 1024) {
      setIsSBOpen(false)
      setIsSBPin(false)
    }

    window.addEventListener('resize', handleOnResize)
    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      window.removeEventListener('resize', handleOnResize)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [setIsSBOpen, setIsSBPin, isMobile])

  const hoverLeftBar = (v: boolean) => {
    if (!isMobile && window.innerWidth > 1023) {
      setIsSBOpen(v)
    }
  }

  const handleMenuClick = () => {
    setIsSBPin(!isSBPin)
  }

  const isActive = (path: string) => location.pathname === path
  const hasActiveChild = (children?: typeof routes) => {
    if (!children) return false
    return children.some((child) => location.pathname === child.path)
  }

  return (
    <aside
      ref={targetRef}
      onMouseOver={() => hoverLeftBar(true)}
      onMouseLeave={() => hoverLeftBar(false)}
      aria-labelledby="primary-heading"
      className={`transition-all duration-300 fixed z-20 bg-white flex-shrink-0 overflow-hidden h-full items-center shadow-card ${
        !isSBOpen && !isSBPin ? 'hidden-aside w-17' : 'w-62.5'
      }`}
    >
      <div className="flex flex-col mx-auto items-stretch h-full">
        <small className="absolute pl-2 left-0 bottom-0 italic text-cyan-800">v{version}</small>
        <div className="h-19.5 flex items-center relative">
          {(isSBOpen || isSBPin) && (
            <NavLink
              to="/"
              className={`transition-opacity duration-300 p-6 block ${
                !isSBOpen && !isSBPin ? 'opacity-0' : 'opacity-1'
              }`}
            >
              <img
                src="/src/assets/images/blue.png"
                className="max-h-8 max-w-full align-middle"
                alt="logo"
              />
            </NavLink>
          )}
          <div className="ml-auto">
            <div className="lg:col-span-10 xl:col-span-10 flex">
              <div className="hidden lg:block flex-grow">
                <div className="flex items-center space-x-2 2xl:space-x-4 text-black px-6">
                  {!isSBPin ? (
                    <MenuIcon
                      className="cursor-pointer h-6 w-5"
                      onClick={handleMenuClick}
                    />
                  ) : (
                    <MenuAlt1Icon
                      className="cursor-pointer h-6 w-5"
                      onClick={handleMenuClick}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          <nav className="text-dark-20 md:mt-4 mt-0">
            {menuItems.map((item, index) => (
              <div key={index}>
                {item.children ? (
                  <div
                    className={`relative rounded-lg mx-2 ${
                      hasActiveChild(item.children) ? 'bg-slate-100/50' : ''
                    } ${!isSBOpen && !isSBPin ? 'arrow-left' : ''}`}
                  >
                    <div className="relative">
                      {hasActiveChild(item.children) && (
                        <span className="absolute inset-y-1 -left-2 w-0.5 h-5/6 rounded-tr-lg rounded-br-lg bg-indigo-410" />
                      )}
                      <span className="inline-flex pl-1.5 items-center w-full text-sm my-0.5 font-normal transition-colors duration-150 hover:text-gray-500/100 focus:text-gray-800">
                        <div>
                          <em className="h-5 w-6 block">
                            {item.meta.icon && (
                              <item.meta.icon
                                className={`w-5 mx-auto ${item.meta.color}`}
                                aria-hidden="true"
                              />
                            )}
                          </em>
                        </div>
                        <span
                          className={`transition-opacity duration-300 ml-3 text-sm font-normal ${
                            !isSBOpen && !isSBPin ? 'opacity-0' : 'opacity-1'
                          }`}
                        >
                          {item.meta.title}
                        </span>
                      </span>
                    </div>
                    <div className="flex flex-col pl-2">
                      {item.children.map((subItem, subIndex) => (
                        <div
                          key={subIndex}
                          className={`relative flex flex-row h-11.25 rounded-lg mb-px mt-0.5 ${
                            isActive(subItem.path) ? 'bg-slate-100/50' : ''
                          }`}
                        >
                          {isActive(subItem.path) && (
                            <span className="absolute inset-y-1 -left-2 w-0.5 h-5/6 rounded-tr-lg rounded-br-lg bg-indigo-410" />
                          )}
                          <NavLink
                            to={subItem.path}
                            className={`inline-flex items-center w-full h-full text-sm my-0.5 font-normal transition-all duration-200 hover:text-gray-500/100 focus:text-gray-800 ${
                              isActive(subItem.path) ? 'text-gray-800' : ''
                            } ${isSBOpen || isSBPin ? 'ml-4.5' : 'ml-2'}`}
                            title={subItem.meta.title}
                          >
                            <div>
                              <em className="h-5 w-6 block">
                                {subItem.meta.icon && (
                                  <subItem.meta.icon
                                    className={`w-5 mx-auto ${subItem.meta.color}`}
                                    aria-hidden="true"
                                  />
                                )}
                              </em>
                            </div>
                            <span
                              className={`transition-opacity duration-300 ml-3 text-sm font-normal ${
                                !isSBOpen && !isSBPin ? 'opacity-0' : 'opacity-1'
                              }`}
                            >
                              {subItem.meta.title}
                            </span>
                          </NavLink>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div
                    className={`relative rounded-lg mx-2 ${
                      isActive(item.path) ? 'bg-slate-100/50' : ''
                    }`}
                  >
                    {isActive(item.path) && (
                      <span className="absolute inset-y-1 -left-2 w-0.5 h-5/6 rounded-tr-lg rounded-br-lg bg-indigo-410" />
                    )}
                    <NavLink
                      to={item.path}
                      className={`inline-flex pl-1.5 items-center w-full h-11.25 text-sm my-0.5 font-normal transition-colors duration-150 hover:text-gray-500/100 focus:text-gray-800 ${
                        isActive(item.path) ? 'text-gray-800' : ''
                      }`}
                      title={item.meta.title}
                    >
                      <div>
                        <em className="h-5 w-6 block">
                          {item.meta.icon && (
                            <item.meta.icon
                              className={`w-5 mx-auto ${item.meta.color}`}
                              aria-hidden="true"
                            />
                          )}
                        </em>
                      </div>
                      <span
                        className={`transition-opacity duration-300 ml-3 text-sm font-normal ${
                          !isSBOpen && !isSBPin ? 'opacity-0' : 'opacity-1'
                        }`}
                      >
                        {item.meta.title}
                      </span>
                    </NavLink>
                  </div>
                )}
              </div>
            ))}
            <hr className="my-4 mx-2" />
            <div
              className={`pl-6.5 text-muted text-12.8 font-bold ${
                !isSBOpen && !isSBPin ? 'hidden' : ''
              }`}
            >
              DOCUMENTATION
            </div>
            <div className="relative mt-0 rounded-lg mx-2">
              <a
                href={documentHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 h-11.25 flex items-center no-underline"
              >
                <div className="inline-flex pl-1.5 items-center w-full text-sm my-0.5 font-normal transition-colors">
                  <div className="h-5 w-6 block">
                    <FontAwesomeIcon
                      icon="rocket"
                      className="w-6 mx-auto text-dark-20"
                    />
                  </div>
                  <span
                    className={`transition-opacity ml-3 text-sm font-normal text-dark-20 ${
                      !isSBOpen && !isSBPin ? 'opacity-0' : 'opacity-1'
                    }`}
                  >
                    Getting started
                  </span>
                </div>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
