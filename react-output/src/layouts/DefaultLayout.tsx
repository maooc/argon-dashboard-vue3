import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import BreadCrumb from '../components/BreadCrumb';
import { useDashboardStore } from '../modules/dashboard/store';
import { useGlobalStore } from '../store';

const DefaultLayout = () => {
  const location = useLocation();
  const { isSBPin } = useDashboardStore();
  const { loading } = useGlobalStore();

  // Get current route info from routes config
  const currentRoute = location.pathname;
  const isDarkBackground = currentRoute.includes('profile');
  const title = currentRoute === '/' ? 'Dashboard' : 
    currentRoute.split('/').pop()?.replace('-', ' ') || 'Dashboard';
  const parentPath = currentRoute === '/' || currentRoute === '/profile' || currentRoute === '/map' ? 'Home' : 
    currentRoute.includes('/components/') ? 'Components' : 'Home';

  return (
    <div className={`h-screen overflow-hidden flex bg-slate-20 w-full ${loading ? 'opacity-50' : ''}`}>
      <Sidebar />
      <div
        className={`main-content flex flex-col flex-1 w-full overflow-auto transition-all duration-300 ${
          !isSBPin ? 'ml-17' : 'ml-62.5 cursor-pointer lg:cursor-default'
        }`}
      >
        <Navigation />
        <div
          className={`w-full h-38 relative bg-transparent border-none ${
            !isDarkBackground ? 'bg-indigo-410' : ''
          }`}
        >
          {!isDarkBackground && (
            <div className="flex items-center py-5 mb-0 px-3.75 pr-3.5 md:px-7.25 md:pl-7.5 pt-6">
              <div className="w-full flex flex-wrap flex-row">
                <div className="flex w-1/2">
                  <div className="text-white text-xl font-semibold inline-block pt-px capitalize">
                    {title}
                  </div>
                  <div className="md:ml-7 hidden md:inline-block pt-1.5">
                    <BreadCrumb parentPath={parentPath} title={title} />
                  </div>
                </div>
                <div className="w-1/2 text-right pt-px pr-px">
                  <button className="w-11.25 h-7 rounded font-semibold text-indigo-410 bg-white border-white hover:text-black hover:bg-white active:bg-slate-100 tracking-wide text-sm px-3 py-1 mr-2">
                    New
                  </button>
                  <button className="w-11.25 h-7 rounded font-semibold text-white bg-transparent border border-white hover:text-black hover:bg-white active:bg-slate-100 tracking-wide text-sm px-3 py-1">
                    Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="w-full mx-auto -mt-24 px-3.5 md:px-7.5 pb-8">
          <Outlet />
        </div>
        <div className="container mx-auto px-4 py-6">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default DefaultLayout;
