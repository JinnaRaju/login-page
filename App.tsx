
import React, { useState } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';

type AuthPage = 'login' | 'signup';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<AuthPage>('login');

  const togglePage = (page: AuthPage) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-700 via-gray-900 to-black">
      <div className="w-full max-w-md mx-auto">
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-2xl p-8">
          <div className="flex justify-center mb-8">
            <div className="bg-gray-900/60 p-1 rounded-xl flex space-x-1">
              <button
                onClick={() => togglePage('login')}
                className={`w-full px-6 py-2 rounded-lg text-sm font-semibold transition-colors duration-300 ${
                  currentPage === 'login' ? 'bg-indigo-600' : 'hover:bg-gray-700'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => togglePage('signup')}
                className={`w-full px-6 py-2 rounded-lg text-sm font-semibold transition-colors duration-300 ${
                  currentPage === 'signup' ? 'bg-indigo-600' : 'hover:bg-gray-700'
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>
          
          {currentPage === 'login' ? <Login /> : <Signup />}
        </div>
      </div>
    </div>
  );
};

export default App;
