import { useState } from 'react';
import { EnvelopeIcon, LockOpenIcon } from '@heroicons/react/24/solid';
import { useAuthStore } from '../../store';

interface LoginFormProps {
  email?: string;
  password?: string;
  description?: string;
}

const LoginForm = ({ email = '', password = '', description = '' }: LoginFormProps) => {
  const { actLogin } = useAuthStore();
  const [formData, setFormData] = useState({ email, password });
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await actLogin(formData);
  };

  return (
    <div className="w-full">
      <div className="bg-secondary text-center pb-6 rounded-lg shadow-lg">
        <div className="px-6 pt-6">
          <div className="text-muted text-center mt-2 mb-4">
            <small className="text-90">Sign in with</small>
          </div>
          <div className="pb-6 flex flex-nowrap text-center justify-center gap-4">
            <button className="bg-white border border-gray-300 rounded px-4 py-2 flex items-center hover:bg-gray-50">
              <img src="/assets/github.png" alt="" className="h-4 w-4" />
              <span className="pl-4 text-indigo-410">Github</span>
            </button>
            <button className="bg-white border border-gray-300 rounded px-4 py-2 flex items-center hover:bg-gray-50">
              <img src="/assets/google.png" alt="" className="h-4 w-4" />
              <span className="pl-4 text-indigo-410">Google</span>
            </button>
          </div>
        </div>
        <div className="content-center items-center w-full lg:p-6 px-6">
          <div className="mb-4 mt-2 text-center">
            <small className="block w-full text-12.8 mb-6 text-muted">
              {description || 'Or sign in with credentials'}
            </small>
          </div>
          <form onSubmit={handleSubmit} className="authentication-form">
            <div className="mb-4 rounded-md relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <EnvelopeIcon className="w-5 h-5 text-gray-210" />
              </div>
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div className="mb-6 rounded-md relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LockOpenIcon className="w-5 h-5 text-gray-210" />
              </div>
              <input
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div className="mb-4 flex items-center">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              />
              <label htmlFor="remember" className="ml-2 block text-sm text-muted font-normal">
                Remember me
              </label>
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-410 text-white font-semibold py-3 px-4 rounded hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
