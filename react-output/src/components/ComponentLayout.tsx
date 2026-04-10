import { Outlet } from 'react-router-dom';

const ComponentLayout = () => {
  return (
    <div className="w-full">
      <Outlet />
    </div>
  );
};

export default ComponentLayout;
