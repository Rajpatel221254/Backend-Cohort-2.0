import React, { useState } from 'react';
import { Link } from 'react-router';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../hook/useAuth';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router';

const Register = () => {

  const user = useSelector(state => state.auth.user)
  const loading = useSelector(state => state.auth.loading)

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const { handleRegister } = useAuth()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await handleRegister(formData)
  };

  if (!loading && user) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#121212] text-gray-200 p-4 font-sans">
      <div className="max-w-md w-full bg-[#1e1e1e] rounded-2xl shadow-xl border border-gray-800 p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-medium text-white tracking-tight">Create an account</h1>
          <p className="text-gray-400 mt-2 text-sm font-light">Join us to start exploring</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              placeholder="your_username"
              className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-[#121212] focus:ring-1 focus:ring-[#60a6af] focus:border-[#60a6af] outline-none transition-all text-white placeholder-gray-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-[#121212] focus:ring-1 focus:ring-[#60a6af] focus:border-[#60a6af] outline-none transition-all text-white placeholder-gray-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-gray-700 bg-[#121212] focus:ring-1 focus:ring-[#60a6af] focus:border-[#60a6af] outline-none transition-all text-white placeholder-gray-500 pr-12"
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors focus:outline-none"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#60a6af] hover:bg-[#528e96] text-[#121212] font-medium py-3 rounded-xl transition-colors focus:ring-4 focus:ring-[#60a6af]/20 outline-none mt-2"
          >
            Create account
          </button>
        </form>

        <div className="mt-8 text-center pt-6 border-t border-gray-800">
          <p className="text-sm text-gray-400">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-[#60a6af] hover:text-[#7bbec7] transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;