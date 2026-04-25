import React from 'react';
import { ScanEye, Menu, UserCircle, LogOut, History as HistoryIcon } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  user: User | null;
  onAuthClick: () => void;
  onLogoutClick: () => void;
  onHistoryClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onAuthClick, onLogoutClick, onHistoryClick }) => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-slate-950/70 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.location.reload()}>
            <div className="p-2 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-lg shadow-lg shadow-purple-500/20">
              <ScanEye className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 hidden sm:block">
              FaunaLens
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-2 md:space-x-4">
                <button 
                  onClick={onHistoryClick}
                  className="hidden md:flex items-center text-sm font-medium text-slate-300 hover:text-purple-400 transition-colors"
                >
                  <HistoryIcon className="w-4 h-4 mr-2" />
                  History
                </button>
                
                <div className="h-6 w-px bg-slate-800 hidden md:block" />

                <div className="flex items-center space-x-3">
                  <span className="text-sm text-slate-300 hidden md:block">
                    Hi, {user.name}
                  </span>
                  <button 
                    onClick={onLogoutClick}
                    className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                    title="Sign Out"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ) : (
              <button 
                onClick={onAuthClick}
                className="flex items-center px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-all border border-slate-700"
              >
                <UserCircle className="w-4 h-4 mr-2" />
                Sign In
              </button>
            )}
            
            <button className="md:hidden p-2 text-slate-400 hover:text-white">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};