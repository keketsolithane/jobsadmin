import React, { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { Moon, Sun, LogIn, Shield, User, Lock } from 'lucide-react';

export default function Login({ onSignIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState({ username: false, password: false });

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      if (username === 'admin' && password === 'admin@jobs123') {
        toast.success('Welcome back, Admin!', {
          icon: '👋',
          style: {
            background: darkMode ? '#1f2937' : '#fff',
            color: darkMode ? '#fff' : '#1f2937',
          }
        });
        onSignIn({ user: 'admin' });
      } else {
        toast.error('Invalid credentials. Please try again.', {
          style: {
            background: darkMode ? '#1f2937' : '#fff',
            color: darkMode ? '#fff' : '#1f2937',
          }
        });
      }
    }, 1500);
  };

  const handleFocus = (field) => {
    setIsFocused(prev => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setIsFocused(prev => ({ ...prev, [field]: false }));
  };

  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900 transition-all duration-500">
        <Toaster 
          position="top-right" 
          toastOptions={{
            className: 'dark:bg-gray-800 dark:text-white',
          }}
        />
        
        {/* Dark Mode Toggle */}
        <div className="absolute top-8 right-8">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-3 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            {darkMode ? 
              <Sun size={22} className="text-yellow-400" /> : 
              <Moon size={22} className="text-indigo-600" />
            }
          </button>
        </div>

        {/* Login Card */}
        <div className="w-full max-w-md mx-4">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 transition-all duration-500 hover:shadow-2xl">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4 shadow-lg">
                <Shield className="text-white" size={28} />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-br from-gray-800 to-indigo-600 dark:from-white dark:to-indigo-400 bg-clip-text text-transparent mb-2">
                Admin Portal
              </h1>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Secure access to dashboard
              </p>
            </div>

            <form onSubmit={handleLogin}>
              {/* Username Field */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User size={18} className={`transition-colors duration-300 ${
                      isFocused.username ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400'
                    }`} />
                  </div>
                  <input
                    type="text"
                    className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300"
                    placeholder="Enter your username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    onFocus={() => handleFocus('username')}
                    onBlur={() => handleBlur('username')}
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock size={18} className={`transition-colors duration-300 ${
                      isFocused.password ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400'
                    }`} />
                  </div>
                  <input
                    type="password"
                    className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300"
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    onFocus={() => handleFocus('password')}
                    onBlur={() => handleBlur('password')}
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading || !username || !password}
                className={`w-full py-4 font-semibold rounded-xl text-white transition-all duration-500 flex items-center justify-center space-x-2 ${
                  loading
                    ? 'bg-indigo-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 hover:shadow-lg transform hover:-translate-y-0.5'
                } ${(!username || !password) && 'opacity-50 cursor-not-allowed'}`}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <LogIn size={18} />
                    <span>Sign In</span>
                  </>
                )}
              </button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-center text-blue-700 dark:text-blue-300 mb-2 font-medium">
                Demo Credentials
              </p>
              <div className="flex justify-center space-x-4 text-xs">
                <div className="text-center">
                  <span className="font-mono text-blue-600 dark:text-blue-400 bg-white/50 dark:bg-gray-700/50 px-2 py-1 rounded">
                    admin
                  </span>
                </div>
                <div className="text-center">
                  <span className="font-mono text-blue-600 dark:text-blue-400 bg-white/50 dark:bg-gray-700/50 px-2 py-1 rounded">
                    admin@jobs123
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}