import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';
import WelcomeLabel from './components/WelcomeLabel';
import SplitBackground from './components/SplitBackground';
import LoginForm from './components/LoginForm';

const Login = () => {
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const accounts = ['admin@argon.com', 'creator@argon.com', 'member@argon.com'];

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  if (isAuthenticated) {
    return null;
  }

  return (
    <div>
      <div className="relative w-full bg-gradient-to-r from-indigo-410 to-indigo-450 py-24 lg:py-32 lg:pt-40">
        <div className="container xl:max-w-5.75xl lg:max-w-4.5xl md:max-w-2.625xl sm:max-w-0.25xl w-full mx-auto px-3.75">
          <div className="text-center mb-12">
            <div className="flex flex-wrap -mx-3.75 justify-center px-3.75">
              <div className="md:flex-9 md:max-w-9/12 lg:flex-8 lg:max-w-2/3">
                <WelcomeLabel />
              </div>
              <div className="md:flex-6 md:max-w-1/2 lg:flex-5 lg:max-w-5/12">
                <h3 className="text-white mt-12 mb-0">
                  <span className="font-bold">You can log in with 3 user types:</span>
                </h3>
                <ul className="text-light mt-4 mb-0 pl-0 lg:pl-7.5">
                  {accounts.map((account, index) => (
                    <li key={index} className="flex">
                      <div className="px-2">{index}.</div>
                      <div className="w-full">
                        Username <strong>{account}</strong> Password <strong>secret</strong>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <SplitBackground />
      </div>
      <div className="container relative xl:max-w-5.75xl lg:max-w-4.5xl md:max-w-2.625xl sm:max-w-0.25xl w-full mx-auto px-3.75 pb-12">
        <div className="relative lg:max-w-5/12 md:max-w-7/12 w-full mx-auto md:px-2 -mt-32">
          <LoginForm email="admin@gmail.com" />
          <div className="flex pt-8">
            <div className="text-sm text-left">
              <Link
                to="/forgot-password"
                className="text-light text-90 font-normal hover:text-[#b1bbc4]"
              >
                Forgot password?
              </Link>
            </div>
            <div className="text-sm ml-auto">
              <Link to="/register" className="text-light text-90 font-normal hover:text-[#b1bbc4]">
                Create new account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
