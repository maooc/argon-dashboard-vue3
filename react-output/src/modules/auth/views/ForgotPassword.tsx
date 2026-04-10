import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';
import WelcomeLabel from './components/WelcomeLabel';
import SplitBackground from './components/SplitBackground';

const ForgotPassword = () => {
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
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
            <h2 className="text-2xl font-bold mb-2">Forgot Password</h2>
            <p className="text-gray-500 mb-6">
              Enter your email address and we'll send you a link to reset your password.
            </p>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full px-3 py-3 border border-gray-300 rounded-md"
                />
                <button
                  type="submit"
                  className="w-full bg-indigo-410 text-white font-semibold py-3 px-4 rounded hover:bg-indigo-500"
                >
                  Send Reset Link
                </button>
              </form>
            ) : (
              <div className="text-green-600">
                <p>Password reset link has been sent to your email!</p>
              </div>
            )}
          </div>
          <div className="flex pt-8 justify-center">
            <Link to="/login" className="text-light text-90 font-normal hover:text-[#b1bbc4]">
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
