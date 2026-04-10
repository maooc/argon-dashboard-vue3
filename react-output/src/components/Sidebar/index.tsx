import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useDashboardStore } from '../../modules/dashboard/store';
import { getNavigationItems } from '../../router/routes';

const Sidebar = () => {
  const location = useLocation();
  const { isSBPin, isSBOpen, toggleMenu } = useDashboardStore();
  const [hovered, setHovered] = useState(false);
  const navItems = getNavigationItems();
  const version = '1.0.0';

  const handleMenuClick = () => {
    toggleMenu();
  };

  const isExpanded = isSBOpen || isSBPin || hovered;

  return (
    <aside
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`transition-all duration-300 fixed z-20 w-62.5 bg-white flex-shrink-0 overflow-hidden h-full items-center shadow-card ${
        !isSBOpen && !isSBPin ? 'hidden-aside w-17' : ''
      }`}
    >
      <div className="flex flex-col mx-auto items-stretch h-full">
        <small className="absolute pl-2 left-0 bottom-0 italic text-cyan-800">v{version}</small>
        <div className="h-19.5 flex items-center relative">
          {(isSBOpen || isSBPin || hovered) && (
            <Link
              to="/"
              className={`transition-opacity duration-300 p-6 block ${!isSBOpen && !isSBPin && !hovered ? 'opacity-0' : 'opacity-100'}`}
            >
              <img src="/assets/blue.png" className="max-h-8 max-w-full align-middle" alt="Logo" />
            </Link>
          )}
          <div className="ml-auto">
            <div className="lg:col-span-10 xl:col-span-10 flex">
              <div className="hidden lg:block flex-grow">
                <div className="flex items-center space-x-2 2xl:space-x-4 text-black px-6">
                  {!isSBPin ? (
                    <Bars3Icon className="cursor-pointer h-6 w-5" onClick={handleMenuClick} />
                  ) : (
                    <XMarkIcon className="cursor-pointer h-6 w-5" onClick={handleMenuClick} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col flex-1 overflow-y-auto">
          <nav className="mt-4">
            {navItems.map((item) => (
              <div key={item.name}>
                <Link
                  to={item.path}
                  className={`flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 ${
                    location.pathname === item.path ? 'bg-gray-100' : ''
                  }`}
                >
                  {item.meta?.icon && <item.meta.icon className="h-5 w-5 mr-3" />}
                  <span className={`${isExpanded ? 'block' : 'hidden'}`}>{item.meta?.title}</span>
                </Link>
                {item.children && (
                  <div className="ml-4">
                    {item.children.map((child: any) => (
                      <Link
                        key={child.name}
                        to={`${item.path}/${child.path}`}
                        className={`flex items-center px-6 py-2 text-gray-600 hover:bg-gray-50 ${
                          location.pathname === `${item.path}/${child.path}` ? 'bg-gray-50' : ''
                        }`}
                      >
                        {child.meta?.icon && <child.meta.icon className="h-4 w-4 mr-3" />}
                        <span className={`${isExpanded ? 'block' : 'hidden'}`}>{child.meta?.title}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
