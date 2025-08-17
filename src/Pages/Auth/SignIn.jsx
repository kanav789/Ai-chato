import React, { useState } from 'react'
import { Link } from 'react-router-dom';

function SignIn() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle sign in submission here
    console.log('Sign In', formData);
  };

  const navigateToSignUp = () => {
    // Navigation logic would go here
    console.log('Navigate to Sign Up');
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full">
        {/* App Name */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">
            AI
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Chato
            </span>
          </h1>
          <p className="text-gray-400 text-lg">
            Your intelligent conversation companion
          </p>
        </div>

        {/* Sign In Form */}
        <div className="bg-black rounded-2xl p-8 shadow-2xl shadow-gray-500 border-2 border-gray-300">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">
              Welcome Back
            </h2>
            <p className="text-gray-400">
              Continue your AI journey
            </p>
          </div>

          <div className="space-y-6">
            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-4 bg-black border-2 border-gray-300 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-gray-300 shadow-lg shadow-gray-500/20 transition-all duration-200 text-lg"
                placeholder="Email Address"
                required
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              </div>
            </div>

            <div className="relative">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-4 bg-black border-2 border-gray-300 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-gray-300 shadow-lg shadow-gray-500/20 transition-all duration-200 text-lg"
                placeholder="Password"
                required
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors text-sm">
                Forgot Password?
              </a>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full py-4 bg-black border-2 border-gray-300 text-white font-semibold rounded-xl hover:bg-gray-300 hover:text-black transform hover:scale-105 transition-all duration-300 shadow-lg shadow-gray-500/30 hover:shadow-xl hover:shadow-gray-400/40 text-lg"
            >
              Sign In
            </button>
          </div>

          <div className="mt-8">
            <p className="text-gray-400 flex gap-2">
              Don't have an account?
              <Link
               to={"/signup"}
                className="text-white underline cursor-pointer hover:text-blue-400 transition-colors"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-600 text-sm">
            By continuing, you agree to our{' '}
            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignIn