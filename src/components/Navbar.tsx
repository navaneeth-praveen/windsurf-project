import React from 'react';
import { User, LogIn, LogOut, Calendar, MessageCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange }) => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-gray-900 border-b border-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <h1 
                className="text-2xl font-bold text-white cursor-pointer hover:text-red-400 transition-colors duration-200 tracking-wider"
                onClick={() => onPageChange('landing')}
              >
                IREZUMI
              </h1>
            </div>
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <button
                  onClick={() => onPageChange('home')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    currentPage === 'home'
                      ? 'bg-red-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  Artists
                </button>
                <button
                  onClick={() => onPageChange('studios')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    currentPage === 'studios'
                      ? 'bg-red-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  Studios
                </button>
                {user && (
                  <button
                    onClick={() => onPageChange('bookings')}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-2 ${
                      currentPage === 'bookings'
                        ? 'bg-red-600 text-white'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    <Calendar size={16} />
                    My Bookings
                  </button>
                )}
                {user && (
                  <button
                    onClick={() => onPageChange('messages')}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-2 ${
                      currentPage === 'messages'
                        ? 'bg-red-600 text-white'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    <MessageCircle size={16} />
                    Messages
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-gray-300">
                  <User size={20} />
                  <span className="text-sm font-medium">{user.username}</span>
                  {user.isArtist && (
                    <span className="bg-red-600 text-xs px-2 py-1 rounded-full">Artist</span>
                  )}
                </div>
                <button
                  onClick={logout}
                  className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onPageChange('login')}
                  className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  <LogIn size={16} />
                  <span>Login</span>
                </button>
                <button
                  onClick={() => onPageChange('register')}
                  className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  <User size={16} />
                  <span>Register</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};