import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { BellIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useDashboardStore } from '../../modules/dashboard/store';
import { useAuthStore } from '../../modules/auth/store';
import SearchBar from '../SearchBar';

const Navigation = () => {
  const location = useLocation();
  const { isSBPin, isSBOpen, toggleMenu } = useDashboardStore();
  const { actLogout } = useAuthStore();
  const [isSearchOpen, setIsSearchOpen] = useState(true);
  const [clickIconBell, setClickIconBell] = useState(false);

  const isDarkBackground = location.pathname.includes('profile');

  return (
    <div
      className={`flex items-center border mx-0 py-2 px-3.25 pl-2.75 md:px-7.25 shadow-sm h-18.5 md:h-19.75 ${
        !isDarkBackground
          ? 'bg-indigo-410 border-indigo-410 border-b-slate-50/10'
          : 'bg-default border-default border-b-cyan-30'
      }`}
    >
      <div className="w-full items-center justify-between">
        <div className="w-full flex basis-auto items-center">
          <div
            className={`transition-all duration-300 mr-auto sm:mr-4 sm:transform-none sm:block overflow-hidden ${
              isSearchOpen ? 'w-0 sm:w-full' : 'w-full'
            }`}
          >
            <SearchBar />
          </div>
          <div
            className={`transition-all duration-300 flex flex-1 flex-row ml-0 md:ml-auto items-center mt-0 gap-7.25 md:gap-7.5 ${
              !isSearchOpen ? 'w-0 overflow-hidden sm:flex' : 'w-full'
            } ${!isDarkBackground ? 'text-slate-50' : 'text-dark-lighter'}`}
          >
            <div className="relative inline-block lg:hidden text-white">
              <div className="flex items-center">
                {!isSBOpen ? (
                  <Bars3Icon className="cursor-pointer h-6 w-6" onClick={toggleMenu} />
                ) : (
                  <XMarkIcon className="cursor-pointer h-6 w-6" onClick={toggleMenu} />
                )}
              </div>
            </div>
            <div className="relative inline-block sm:hidden">
              <div className="flex items-center">
                {!isSBPin && isSearchOpen && (
                  <div
                    className="cursor-pointer h-6 w-6"
                    onClick={() => setIsSearchOpen(false)}
                  >
                    Search
                  </div>
                )}
              </div>
            </div>
            <div className="relative inline-block">
              <BellIcon
                className={`cursor-pointer h-6 w-6 ${
                  clickIconBell ? 'text-yellow-500' : ''
                }`}
                onClick={() => setClickIconBell(!clickIconBell)}
              />
            </div>
            <button
              onClick={actLogout}
              className="text-sm font-medium hover:opacity-75"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navigation;
