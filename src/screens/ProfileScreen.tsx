import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Shield, LogOut, Package, Settings, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export const ProfileScreen: React.FC = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl border border-gray-100 shadow-2xl shadow-indigo-50 overflow-hidden"
      >
        <div className="bg-indigo-600 h-32 relative">
          <div className="absolute -bottom-12 left-8">
            <div className="w-24 h-24 rounded-3xl bg-white p-1 shadow-xl">
              <div className="w-full h-full rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                <User className="w-12 h-12" />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-16 pb-8 px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-black text-gray-900">{profile?.name}</h1>
              <p className="text-gray-500 font-medium">{profile?.email}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="mt-4 sm:mt-0 flex items-center space-x-2 text-red-600 font-bold hover:bg-red-50 px-6 py-3 rounded-2xl transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1">Account Information</h3>
              
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <Mail className="w-6 h-6 text-indigo-600" />
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase">Email</p>
                  <p className="text-gray-900 font-bold">{profile?.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <Shield className="w-6 h-6 text-indigo-600" />
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase">Role</p>
                  <p className="text-gray-900 font-bold capitalize">{profile?.role}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1">Quick Actions</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <button className="flex flex-col items-center justify-center p-6 bg-white border border-gray-100 rounded-3xl hover:border-indigo-600 hover:shadow-lg transition-all group">
                  <Package className="w-8 h-8 text-gray-400 group-hover:text-indigo-600 mb-3 transition-colors" />
                  <span className="text-sm font-bold text-gray-700">Orders</span>
                </button>
                <button className="flex flex-col items-center justify-center p-6 bg-white border border-gray-100 rounded-3xl hover:border-indigo-600 hover:shadow-lg transition-all group">
                  <Heart className="w-8 h-8 text-gray-400 group-hover:text-indigo-600 mb-3 transition-colors" />
                  <span className="text-sm font-bold text-gray-700">Favorites</span>
                </button>
                <button className="flex flex-col items-center justify-center p-6 bg-white border border-gray-100 rounded-3xl hover:border-indigo-600 hover:shadow-lg transition-all group">
                  <Settings className="w-8 h-8 text-gray-400 group-hover:text-indigo-600 mb-3 transition-colors" />
                  <span className="text-sm font-bold text-gray-700">Settings</span>
                </button>
                <button className="flex flex-col items-center justify-center p-6 bg-white border border-gray-100 rounded-3xl hover:border-indigo-600 hover:shadow-lg transition-all group">
                  <User className="w-8 h-8 text-gray-400 group-hover:text-indigo-600 mb-3 transition-colors" />
                  <span className="text-sm font-bold text-gray-700">Edit</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
