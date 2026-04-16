'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Settings, 
  Bolt,
  LogOut
} from 'lucide-react';

export const AdminSidebar: React.FC = () => {
  const pathname = usePathname();
  const { user } = useSelector((state: RootState) => state.auth);

  const navigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Products', href: '/admin/products', icon: Package },
    { name: 'Orders', href: '/admin/orders', icon: ShoppingCart },
    { name: 'Customers', href: '/admin/customers', icon: Users },
    { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <aside className="hidden lg:flex flex-col h-screen w-64 border-r border-slate-200/50 bg-slate-50 py-6 fixed left-0 top-0 overflow-y-auto">
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-container rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
          <Bolt size={24} fill="currentColor" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-primary tracking-tighter">Apex Ethos</h1>
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Admin Console</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center px-6 py-3 transition-colors group ${
                isActive
                  ? 'text-primary font-bold border-r-4 border-primary bg-slate-200/50'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <item.icon 
                size={20} 
                className={`mr-4 transition-colors ${isActive ? 'text-primary' : 'text-slate-400 group-hover:text-primary'}`} 
              />
              <span className="tracking-tight font-medium text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-6 mt-auto pt-6 border-t border-slate-200/50">
        <div className="flex items-center gap-3">
          <img 
            alt="Admin Avatar" 
            className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
            src={user?.profile.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"}
          />
          <div className="overflow-hidden">
            <p className="text-sm font-bold text-on-surface truncate">{user?.profile.full_name || 'Alex River'}</p>
            <p className="text-[10px] uppercase font-bold text-slate-500">Super Admin</p>
          </div>
        </div>
        <button className="w-full mt-4 flex items-center justify-center gap-2 py-2 text-xs font-bold text-error bg-error/10 rounded-lg hover:bg-error hover:text-white transition-all">
          <LogOut size={14} />
          Eject Session
        </button>
      </div>
    </aside>
  );
};
