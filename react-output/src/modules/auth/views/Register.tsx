import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';
import WelcomeLabel from './components/WelcomeLabel';
import SplitBackground from './components/SplitBackground';

const Register = () => {
  const { isAuthenticated, actLogin } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await actLogin({ email: 'newuser@example.com', password: 'password' });
  };

  if (isAuthenticated) {
    return null;
  }

  return (
    <div>
      <div className="relative w-full bg-gradient-to-r from-indigo-410 to-indigo-450 py-24 lg:py-32 lg:pt-40">
        <div className="container xl:max-w-5.75xl lg:max-w-4.5xl md:max-w-2.625xl sm:max-w-0.25xl w-full mx-auto px-3.75">
          <div className="text-center mb-12">
            <WelcomeLabel />
          </div>
        </div>
        <SplitBackground />
      </div>
      <div className="container relative xl:max-w-5.75xl lg:max-w-4.5xl md:max-w-2.625xl sm:max-w-0.25xl w-full mx-auto px-3.75 pb-12">
        <div className="relative lg:max-w-5/12 md:max-w-7/12 w-full mx-auto md:px-2 -mt-32">
          <div className="bg-secondary text-center pb-6 rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Create Account</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                className="block w-full px-3 py-3 border border-gray-300 rounded-md"
              />
              <input
                type="email"
                placeholder="Email"
                className="block w-full px-3 py-3 border border-gray-300 rounded-md"
              />
              <input
                type="password"
                placeholder="Password"
                className="block w-full px-3 py-3 border border-gray-300 rounded-md"
              />
              <input
                type="password"
                placeholder="Confirm Password"
                className="block w-full px-3 py-3 border border-gray-300 rounded-md"
              />
              <div className="flex items-center">
                <input type="checkbox" id="agree" className="h-4 w-4" />
                <label htmlFor="agree" className="ml-2 text-sm">
                  I agree with the Privacy Policy
                </label>
              </div>
              <button
                type="submit"
                className="w-full bg-indigo-410 text-white font-semibold py-3 px-4 rounded hover:bg-indigo-500"
              >
                Create account
              </button>
            </form>
          </div>
          <div className="flex pt-8 justify-center">
            <Link to="/login" className="text-light text-90 font-normal hover:text-[#b1bbc4]">
              Already have an account? Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
