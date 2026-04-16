'use client';

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { Search, Bell, UserCircle, Menu } from 'lucide-react';

interface AdminHeaderProps {
  onMenuToggle?: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({ onMenuToggle }) => {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <header className="flex justify-between items-center w-full px-4 md:px-8 h-16 bg-white/70 backdrop-blur-md border-b border-slate-200/50 sticky top-0 z-40">
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={onMenuToggle}
          className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
        >
          <Menu size={20} />
        </button>
        <div className="relative w-full max-w-xl hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            className="w-full bg-slate-100 border-none rounded-xl py-2 pl-10 text-sm focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400" 
            placeholder="Search orders, products, or metrics..." 
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <button className="relative text-slate-500 hover:text-primary p-2 transition-all">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full ring-2 ring-white"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200/50">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-bold text-slate-700 leading-none mb-1">
              {user?.profile.full_name || 'Admin Console'}
            </p>
            <p className="text-[10px] uppercase tracking-widest text-primary font-bold">Standard</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            {user?.profile.avatar ? (
              <img src={user.profile.avatar} className="w-full h-full rounded-full object-cover" />
            ) : (
              <UserCircle size={28} />
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
