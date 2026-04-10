import { Link } from 'react-router-dom';

const AuthNavigation = () => {
  return (
    <nav className="flex items-center justify-between">
      <Link to="/" className="text-white text-xl font-bold">
        <img src="/assets/white.png" alt="Logo" className="h-8" />
      </Link>
      <div className="flex items-center space-x-4">
        <Link to="/" className="text-white hover:text-gray-300 text-sm font-medium">
          Dashboard
        </Link>
        <Link to="/login" className="text-white hover:text-gray-300 text-sm font-medium">
          Login
        </Link>
        <Link to="/register" className="text-white hover:text-gray-300 text-sm font-medium">
          Register
        </Link>
      </div>
    </nav>
  );
};

export default AuthNavigation;
