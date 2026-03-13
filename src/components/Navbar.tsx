import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { auth } from '../firebase';

export const Navbar: React.FC = () => {
  const { user, profile, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <ShoppingBag className="w-8 h-8 text-indigo-600" />
              <span className="text-xl font-bold tracking-tight text-gray-900">SwiftShop</span>
            </Link>

            {isAdmin && (
              <Link to="/admin" className="flex items-center space-x-1.5 text-indigo-600 font-bold text-sm bg-indigo-50 px-4 py-1.5 rounded-full hover:bg-indigo-100 transition-all">
                <ShieldCheck className="w-4 h-4" />
                <span>Admin</span>
              </Link>
            )}
          </div>

          <div className="flex items-center space-x-6">
            {user ? (
              <>
                <Link to="/cart" className="relative p-2 text-gray-600 hover:text-indigo-600 transition-colors">
                  <ShoppingCart className="w-6 h-6" />
                </Link>
                <Link to="/profile" className="flex items-center space-x-2 p-2 text-gray-600 hover:text-indigo-600 transition-colors">
                  <User className="w-6 h-6" />
                  <span className="hidden sm:inline text-sm font-medium">{profile?.name}</span>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                >
                  <LogOut className="w-6 h-6" />
                </button>
              </>
            ) : (
              <Link 
                to="/login" 
                className="bg-indigo-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
