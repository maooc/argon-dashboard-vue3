import { Outlet, useLocation, Link } from 'react-router-dom';
import { getNavigationItems } from '../../router/routes';

const ComponentLayout = () => {
  const location = useLocation();
  const navItems = getNavigationItems();
  const componentNav = navItems.find((item: any) => item.name === 'Components');

  return (
    <div className="w-full">
      <div className="flex flex-wrap">
        <div className="w-full lg:w-1/4 lg:pr-4 mb-6 lg:mb-0">
          <div className="bg-white rounded-lg shadow p-4">
            <h3 className="text-lg font-semibold mb-4">Components</h3>
            <nav className="space-y-2">
              {componentNav?.children?.map((child: any, index: number) => (
                <Link
                  key={index}
                  to={`/components/${child.path}`}
                  className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
                    location.pathname === `/components/${child.path}`
                      ? 'bg-indigo-50 text-indigo-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <child.meta.icon className={`mr-3 h-5 w-5 ${child.meta.color}`} />
                  {child.meta.title}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="w-full lg:w-3/4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default ComponentLayout;
