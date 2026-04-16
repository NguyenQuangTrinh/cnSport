'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { useTranslation } from '../../hooks/useTranslation';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { authService } from '../../services/authService';
import { logout } from '../../store/slices/authSlice';
import { translations } from '../../i18n/translations';
import { UserRole } from '../../types/user';

export const Header: React.FC = () => {
  const t = useTranslation();
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const lang = useSelector((state: RootState) => state.ui.language);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const userMenuRef = useRef<NodeJS.Timeout | null>(null);

  const megaMenuData: Record<string, { items: { id: string; icon: string }[] }> = {
    racket: {
      items: [
        { id: 'tennis', icon: 'sports_tennis' },
        { id: 'badminton', icon: 'badminton' },
        { id: 'squash', icon: 'sports_tennis' },
        { id: 'tableTennis', icon: 'sports_tennis' },
        { id: 'pickleball', icon: 'sports_tennis' }
      ]
    },
    ball: {
      items: [
        { id: 'football', icon: 'sports_soccer' },
        { id: 'basketball', icon: 'sports_basketball' },
        { id: 'volleyball', icon: 'sports_volleyball' },
        { id: 'handball', icon: 'sports_handball' },
        { id: 'rugby', icon: 'sports_rugby' }
      ]
    },
    outdoor: {
      items: [
        { id: 'hiking', icon: 'hiking' },
        { id: 'cycling', icon: 'directions_bike' },
        { id: 'running', icon: 'directions_run' },
        { id: 'climbing', icon: 'terrain' },
        { id: 'camping', icon: 'forest' }
      ]
    },
    fitness: {
      items: [
        { id: 'yoga', icon: 'self_improvement' },
        { id: 'gym', icon: 'weight' },
        { id: 'crossfit', icon: 'fitness_center' },
        { id: 'boxing', icon: 'sports_mma' },
        { id: 'pilates', icon: 'accessibility_new' }
      ]
    },
    water: {
      items: [
        { id: 'swimming', icon: 'pool' },
        { id: 'surfing', icon: 'surfing' },
        { id: 'kayaking', icon: 'kayaking' },
        { id: 'diving', icon: 'scuba_diving' },
        { id: 'sailing', icon: 'sailing' }
      ]
    }
  };

  const navLinks = [
    { id: 'racket', name: t.nav.racket, href: '/category/racket' },
    { id: 'ball', name: t.nav.ball, href: '/category/ball' },
    { id: 'outdoor', name: t.nav.outdoor, href: '/category/outdoor' },
    { id: 'fitness', name: t.nav.fitness, href: '/category/fitness' },
    { id: 'water', name: t.nav.water, href: '/category/water' }
  ];

  const handleMouseEnter = (id: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setHoveredCategory(id);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setHoveredCategory(null);
    }, 200);
  };

  const handleUserMouseEnter = () => {
    if (userMenuRef.current) clearTimeout(userMenuRef.current);
    setIsUserMenuOpen(true);
  };

  const handleUserMouseLeave = () => {
    userMenuRef.current = setTimeout(() => {
      setIsUserMenuOpen(false);
    }, 300);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    const handleResize = () => setWindowWidth(window.innerWidth);
    
    // Set initial width
    setWindowWidth(window.innerWidth);
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const isMobile = windowWidth < 768;

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const handleLogout = async () => {
    try {
      await authService.logout();
      dispatch(logout());
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  return (
    <>
      {/* Mobile Navigation Drawer - MOVED TO TOP OF DOM TO PREVENT CLIPPING */}
      <div className={`xl:hidden fixed inset-0 z-[1000] transition-all duration-500 overflow-hidden ${
        isMobileMenuOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
      }`}>
        {/* Backdrop overlay - INCREASED DARKNESS */}
        <div 
          className={`fixed inset-0 bg-slate-950/90 backdrop-blur-md transition-opacity duration-500 ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        {/* Drawer Content */}
        <div className={`absolute top-0 right-0 h-screen w-[85%] bg-white shadow-[-20px_0_60px_rgba(0,0,0,0.5)] transition-transform duration-500 flex flex-col ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-[110%]'
        }`}>
            {/* Drawer Header */}
            <div className="p-8 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-low shrink-0">
                <div className="flex flex-col">
                    <span className="text-2xl font-black italic tracking-tighter uppercase text-on-surface leading-none mb-1">CNSport</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">Lab Search Menu</span>
                </div>
                <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-outline-variant/10 shadow-lg active:scale-90 transition-all"
                >
                    <span className="material-symbols-outlined text-on-surface text-2xl">close</span>
                </button>
            </div>

            {/* Drawer Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {navLinks.map((link) => (
                    <div key={link.id} className="border-b border-outline-variant/5 last:border-0 overflow-hidden">
                        <button 
                            onClick={() => setExpandedCategory(expandedCategory === link.id ? null : link.id)}
                            className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-surface-container-low transition-all group"
                        >
                            <span className={`text-md font-black uppercase tracking-widest transition-colors ${
                                expandedCategory === link.id ? 'text-primary' : 'text-on-surface'
                            }`}>{link.name}</span>
                            <span className={`material-symbols-outlined transition-transform duration-300 ${
                                expandedCategory === link.id ? 'rotate-180 text-primary' : 'text-outline'
                            }`}>keyboard_arrow_down</span>
                        </button>
                        
                        {/* Subcategories Accordion */}
                        <div className={`grid transition-all duration-500 ease-in-out ${
                            expandedCategory === link.id ? 'grid-rows-[1fr] opacity-100 mt-2 mb-4' : 'grid-rows-[0fr] opacity-0'
                        }`}>
                            <div className="overflow-hidden space-y-1 px-2">
                                {megaMenuData[link.id].items.map((item) => (
                                    <Link 
                                        key={item.id} 
                                        href={`/category/${link.id}/${item.id}`}
                                        className="flex items-center gap-4 p-3 rounded-xl hover:bg-primary-container/10 group/item transition-all"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center group-hover/item:bg-primary group-hover/item:text-white transition-all">
                                            <span className="material-symbols-outlined text-xl">{item.icon}</span>
                                        </div>
                                        <div>
                                            <h6 className="text-[11px] font-black uppercase tracking-widest text-on-surface">
                                                {(translations[lang].nav as any).subcategories[link.id][item.id]}
                                            </h6>
                                            <span className="text-[8px] font-black text-outline uppercase tracking-tight opacity-60">Kinetic Spec</span>
                                        </div>
                                    </Link>
                                ))}
                                <Link 
                                    href={link.href}
                                    className="block text-center mt-4 p-3 border border-primary/20 rounded-xl text-[9px] font-black text-primary uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Explore All {link.name}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Drawer Footer Utilities */}
            <div className="p-6 bg-surface-container-low border-t border-outline-variant/10 space-y-4 shrink-0">
                <div className="flex gap-4">
                    <button className="flex-1 p-4 bg-white border border-outline-variant/10 rounded-2xl flex flex-col items-center gap-1 shadow-sm">
                        <span className="material-symbols-outlined text-xl text-outline">favorite</span>
                        <span className="text-[8px] font-black uppercase tracking-widest text-outline">Wishlist</span>
                    </button>
                    <button className="flex-1 p-4 bg-white border border-outline-variant/10 rounded-2xl flex flex-col items-center gap-1 shadow-sm">
                        <span className="material-symbols-outlined text-xl text-outline">shopping_cart</span>
                        <span className="text-[8px] font-black uppercase tracking-widest text-outline">Cart</span>
                    </button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-white border border-outline-variant/10 rounded-2xl shadow-sm">
                    <span className="text-[10px] font-black uppercase tracking-widest text-on-surface">Language Preference</span>
                    <LanguageSwitcher />
                </div>

                {!isAuthenticated && (
                     <Link 
                        href="/login" 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="w-full flex items-center justify-center p-5 bg-primary-container text-on-primary-container rounded-2xl shadow-xl shadow-primary/20 group hover:scale-[1.02] transition-all"
                    >
                        <span className="text-xs font-black uppercase tracking-[0.2em]">Join the Clan</span>
                        <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">bolt</span>
                    </Link>
                )}
            </div>
        </div>
      </div>

      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-md border-b border-black/5 py-3 md:py-4 shadow-sm' 
            : 'bg-gradient-to-b from-black/40 via-black/10 to-transparent py-4 md:py-6'
        } ${isMobileMenuOpen ? 'pointer-events-none' : ''}`}
        onMouseLeave={handleMouseLeave}
      >
        <div className="flex justify-between items-center px-4 md:px-8 lg:px-12 max-w-[1920px] mx-auto text-white">
          {/* Left: Branding & Nav */}
          <div className="flex items-center gap-4 md:gap-12">
            <Link href="/" className="flex items-center gap-1 group z-[60]">
              <span className="material-symbols-outlined text-primary-container text-2xl md:text-3xl group-hover:scale-110 transition-transform drop-shadow-sm">bolt</span>
              <span className={`text-lg md:text-2xl font-black italic tracking-tighter uppercase transition-colors ${
                isScrolled ? 'text-on-surface' : 'text-white'
              }`}>CNSport</span>
            </Link>
            
            <div className="hidden xl:flex gap-8 items-center pt-1">
              {navLinks.map((link) => (
                <div 
                  key={link.id}
                  onMouseEnter={() => handleMouseEnter(link.id)}
                  className="relative py-6 px-4 -my-6 -mx-4 cursor-pointer group/nav flex items-center"
                >
                  <Link 
                    href={link.href}
                    className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all relative overflow-hidden pb-1 z-10 ${
                      isScrolled ? 'text-outline hover:text-primary' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {link.name}
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-primary-container transition-all duration-300 ${
                      hoveredCategory === link.id ? 'w-full' : 'w-0'
                    }`}></span>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Actions */}
          <div className={`flex items-center gap-3 md:gap-6 z-[60] ${isMobileMenuOpen ? 'opacity-0 invisible' : 'opacity-100 visible'} transition-all duration-300`}>
            {/* Morphing Search */}
            <div className={`flex items-center transition-all duration-500 ${isSearchExpanded ? 'flex-1 md:flex-none' : ''}`}>
              <div 
                onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                className={`flex items-center transition-all duration-500 group/search border border-outline-variant/10 cursor-pointer shadow-sm ${
                isScrolled 
                  ? 'bg-surface-container-low focus-within:bg-surface-container' 
                  : 'bg-white/10 backdrop-blur-md focus-within:bg-white/20'
              } ${
                  isSearchExpanded 
                    ? 'w-full md:w-auto px-4 py-2 rounded-2xl md:rounded-full h-11 md:h-auto overflow-hidden'
                    : 'w-11 h-11 md:w-auto md:h-auto md:px-4 md:py-2 rounded-full overflow-hidden'
                } focus-within:ring-2 focus-within:ring-primary/20`}
              >
                <div className="flex items-center justify-center w-full md:w-auto">
                  <span className={`material-symbols-outlined text-2xl md:text-lg transition-colors ${
                    isScrolled ? 'text-outline group-hover/search:text-primary' : 'text-white/60 group-hover/search:text-white'
                  }`}>search</span>
                  
                  <input 
                    className={`bg-transparent border-none focus:ring-0 outline-none text-xs font-bold transition-all placeholder:text-outline/50 uppercase italic ${
                      isSearchExpanded ? 'block w-32 ml-2' : 'hidden md:block w-0 md:w-32 md:ml-2 focus:md:w-48'
                    }`} 
                    placeholder={t.nav.search} 
                    type="text"
                    autoFocus={isSearchExpanded}
                    autoComplete="off"
                    onClick={(e) => e.stopPropagation()}
                    onBlur={() => isMobile && setIsSearchExpanded(false)}
                  />
                </div>
              </div>
            </div>

            <div className={`flex items-center gap-2 md:gap-4 border-l pl-3 md:pl-6 transition-colors ${
              isScrolled ? 'border-outline-variant/20 text-on-surface' : 'border-white/20 text-white'
            } ${isSearchExpanded ? 'hidden sm:flex' : 'flex'}`}>
              <button className="material-symbols-outlined text-xl md:text-2xl hover:scale-110 transition-transform hidden sm:block">favorite</button>
              <button className="material-symbols-outlined text-xl md:text-2xl hover:scale-110 transition-transform relative">
                  shopping_cart
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-primary text-[8px] font-black text-on-primary flex items-center justify-center rounded-full">3</span>
              </button>

              <div className={`h-6 w-px mx-1 md:mx-2 bg-current opacity-20 hidden md:block`}></div>
              <div className="hidden md:block">
                <LanguageSwitcher />
              </div>

              {isAuthenticated ? (
                <div 
                  className="relative group"
                  onMouseEnter={handleUserMouseEnter}
                  onMouseLeave={handleUserMouseLeave}
                >
                  <button 
                    className={`w-9 h-9 md:w-10 md:h-10 rounded-full border-2 flex items-center justify-center overflow-hidden transition-all ${
                      isScrolled ? 'bg-surface-container-high border-primary/20' : 'bg-white/10 border-white/20'
                    } ${isUserMenuOpen ? 'border-primary ring-4 ring-primary/10' : ''}`}
                  >
                    <span className="material-symbols-outlined text-xl text-primary-container">person</span>
                  </button>

                  {/* User Dropdown Dialog - REFACTORED TO KINETIC ALPHA DESIGN */}
                  <div className={`absolute top-full right-0 mt-4 w-[370px] bg-[#F8FAFF] rounded-[2.5rem] shadow-2xl border border-outline-variant/10 transition-all duration-500 origin-top-right overflow-hidden z-[70] ${
                    isUserMenuOpen ? 'opacity-100 scale-100 translate-y-0 visible' : 'opacity-0 scale-95 -translate-y-2 invisible'
                  }`}>
                      {/* Profile Header Section */}
                      <div className="p-8 pb-6 flex items-center gap-6">
                        <div className="relative">
                          <div className={`w-20 h-20 rounded-3xl overflow-hidden border-4 shadow-xl ${
                            user?.roles?.includes(UserRole.SUPER_ADMIN) || user?.roles?.includes(UserRole.ADMIN) 
                              ? 'border-green-600 shadow-green-600/20' 
                              : 'border-primary shadow-primary/20'
                          }`}>
                            <img 
                              src={user?.profile?.avatar || "https://lh3.googleusercontent.com/d/1vN_N1qI1L_I1L_I1L_I1L_I1L_I1L_I1"} 
                              alt="Profile" 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full border-4 border-[#F8FAFF] flex items-center justify-center ${
                            user?.roles?.includes(UserRole.SUPER_ADMIN) || user?.roles?.includes(UserRole.ADMIN) ? 'bg-green-600' : 'bg-primary'
                          }`}>
                            <span className="material-symbols-outlined text-white text-[14px]">
                              {user?.roles?.includes(UserRole.SUPER_ADMIN) || user?.roles?.includes(UserRole.ADMIN) ? 'security' : 'bolt'}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col">
                          <h4 className="text-2xl font-black text-[#1E293B] italic uppercase tracking-tighter leading-tight">{user?.profile?.full_name || 'Pilot Alpha'}</h4>
                          <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-3">
                            {user?.roles?.includes(UserRole.SUPER_ADMIN) ? 'Access: Super Admin' : 
                             user?.roles?.includes(UserRole.ADMIN) ? 'Access: Administrator' : 
                             'Level: Kinetic Alpha'}
                          </p>
                          <div className={`inline-flex px-3 py-1 rounded-full border ${
                            user?.roles?.includes(UserRole.SUPER_ADMIN) || user?.roles?.includes(UserRole.ADMIN)
                              ? 'bg-green-600/10 border-green-600/20'
                              : 'bg-primary/10 border-primary/20'
                          }`}>
                             <span className={`text-[9px] font-black uppercase tracking-widest whitespace-nowrap ${
                               user?.roles?.includes(UserRole.SUPER_ADMIN) || user?.roles?.includes(UserRole.ADMIN) ? 'text-green-700' : 'text-primary'
                             }`}>
                               {user?.roles?.includes(UserRole.SUPER_ADMIN) ? 'Full System Clearance' : 
                                user?.roles?.includes(UserRole.ADMIN) ? 'Console Authorization' : 
                                'Gold Elite Member'}
                             </span>
                          </div>
                        </div>
                      </div>

                      {/* Stats Section */}
                      <div className="px-8 pb-8 grid grid-cols-2 gap-4">
                        <div className="bg-white p-5 rounded-3xl border border-outline-variant/5 shadow-sm">
                           <p className="text-[9px] font-black text-outline uppercase tracking-widest mb-1 opacity-60">
                             {user?.roles?.includes(UserRole.SUPER_ADMIN) || user?.roles?.includes(UserRole.ADMIN) ? 'Active Nodes' : 'Apex Points'}
                           </p>
                           <h5 className="text-2xl font-black text-[#1E293B] tabular-nums tracking-tighter">
                             {user?.roles?.includes(UserRole.SUPER_ADMIN) || user?.roles?.includes(UserRole.ADMIN) ? '1,024' : '12,450'}
                           </h5>
                        </div>
                        <div className="bg-white p-5 rounded-3xl border border-outline-variant/5 shadow-sm flex flex-col justify-between">
                           <p className="text-[9px] font-black text-outline uppercase tracking-widest mb-1 opacity-60">Status</p>
                           <div className="flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                             <span className="text-[10px] font-black uppercase text-[#1E293B]">Live Uplink</span>
                           </div>
                        </div>
                      </div>
                      
                      {/* Navigation Section */}
                      <div className="px-4 pb-4 bg-white rounded-t-[2.5rem]">
                          <div className="p-2 space-y-1">
                            {/* Admin Specific Links */}
                            {(user?.roles?.includes(UserRole.SUPER_ADMIN) || user?.roles?.includes(UserRole.ADMIN)) && (
                              <div className="mb-2 p-2 bg-slate-100/50 rounded-2xl border border-slate-200/50">
                                <p className="px-2 pb-2 text-[9px] font-black text-slate-400 uppercase tracking-widest">Command Center</p>
                                <Link href="/admin/dashboard" className="flex items-center justify-between p-3 rounded-xl hover:bg-green-600 hover:text-white transition-all group/admin text-slate-700">
                                    <div className="flex items-center gap-3">
                                      <span className="material-symbols-outlined text-sm group-hover/admin:text-white text-slate-400">dashboard</span>
                                      <span className="text-[11px] font-black uppercase tracking-widest">Admin Dashboard</span>
                                    </div>
                                    <span className="material-symbols-outlined text-[14px] group-hover/admin:rotate-45 transition-transform text-slate-400 group-hover:text-white">rocket_launch</span>
                                </Link>
                                <Link href="/admin/products" className="flex items-center justify-between p-3 rounded-xl hover:bg-green-600 hover:text-white transition-all group/admin text-slate-700">
                                    <div className="flex items-center gap-3">
                                      <span className="material-symbols-outlined text-sm group-hover/admin:text-white text-slate-400">inventory_2</span>
                                      <span className="text-[11px] font-black uppercase tracking-widest">Inventory Control</span>
                                    </div>
                                    <span className="material-symbols-outlined text-[14px] text-slate-400 group-hover:text-white">tune</span>
                                </Link>
                              </div>
                            )}

                            <Link href="/profile" className="flex items-center justify-between p-4 rounded-2xl hover:bg-surface-container-low transition-all group/item">
                                <div className="flex items-center gap-4">
                                  <span className="material-symbols-outlined text-outline group-hover/item:text-primary transition-colors">person</span>
                                  <span className="text-xs font-black uppercase tracking-widest text-[#1E293B]">Profile & Settings</span>
                                </div>
                                <span className="material-symbols-outlined text-outline opacity-0 group-hover/item:opacity-100 translate-x-2 group-hover/item:translate-x-0 transition-all">chevron_right</span>
                            </Link>

                            <Link href="/wishlist" className="flex items-center justify-between p-4 rounded-2xl hover:bg-surface-container-low transition-all group/item">
                                <div className="flex items-center gap-4">
                                  <span className="material-symbols-outlined text-outline group-hover/item:text-primary transition-colors">favorite</span>
                                  <span className="text-xs font-black uppercase tracking-widest text-[#1E293B]">Wishlist</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="w-6 h-6 bg-primary text-white text-[10px] font-black flex items-center justify-center rounded-lg shadow-lg shadow-primary/20">8</span>
                                </div>
                            </Link>

                            <Link href="/orders" className="flex items-center justify-between p-4 rounded-2xl hover:bg-surface-container-low transition-all group/item">
                                <div className="flex items-center gap-4">
                                  <span className="material-symbols-outlined text-outline group-hover/item:text-primary transition-colors">history</span>
                                  <span className="text-xs font-black uppercase tracking-widest text-[#1E293B]">Order History</span>
                                </div>
                                <span className="material-symbols-outlined text-outline opacity-0 group-hover/item:opacity-100 translate-x-2 group-hover/item:translate-x-0 transition-all">chevron_right</span>
                            </Link>

                            {/* Performance Lab Logic */}
                            {!(user?.roles?.includes(UserRole.SUPER_ADMIN) || user?.roles?.includes(UserRole.ADMIN)) && (
                              <Link href="/performance-lab" className="flex items-center justify-between p-4 rounded-2xl hover:bg-surface-container-low transition-all group/item">
                                  <div className="flex items-center gap-4">
                                    <span className="material-symbols-outlined text-outline group-hover/item:text-primary transition-colors">biotech</span>
                                    <span className="text-xs font-black uppercase tracking-widest text-[#1E293B]">Performance Lab</span>
                                  </div>
                                  <span className="material-symbols-outlined text-outline opacity-0 group-hover/item:opacity-100 translate-x-2 group-hover/item:translate-x-0 transition-all">chevron_right</span>
                              </Link>
                            )}
                          </div>

                          <div className="px-4 pb-4">
                            <button 
                              onClick={handleLogout}
                              className="w-full flex items-center justify-center gap-3 p-5 bg-[#FFF1F1] hover:text-white hover:bg-error-container hover:text-on-error-container text-[#C0392B] rounded-[1.5rem] transition-all font-black text-xs uppercase tracking-[0.2em] group"
                            >
                                <span className="material-symbols-outlined text-xl group-hover:rotate-12 transition-transform">logout</span>
                                Logout Session
                            </button>
                          </div>
                      </div>
                  </div>
                </div>
              ) : (
                  <Link href="/login" className="hidden sm:inline-flex btn-primary-gradient px-4 md:px-7 py-2 md:py-3 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-on-primary-container shadow-lg shadow-primary/20">
                      Join
                  </Link>
              )}

              {/* Hamburger Toggle */}
              <button 
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className={`xl:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 transition-all relative ${
                      isMobileMenuOpen ? 'rotate-180' : ''
                  }`}
              >
                  <span className={`w-6 h-0.5 bg-current rounded-full transition-all duration-300 ${
                      isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                  }`} />
                  <span className={`w-6 h-0.5 bg-current rounded-full transition-all duration-300 ${
                      isMobileMenuOpen ? 'opacity-0 scale-x-0' : ''
                  }`} />
                  <span className={`w-6 h-0.5 bg-current rounded-full transition-all duration-300 ${
                      isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                  }`} />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Mega Menu Dropdown - MOVED INSIDE NAV FOR POSITIONING CONTEXT */}
        {hoveredCategory && (
          <div 
            className={`hidden xl:block absolute top-[100%] left-0 w-full shadow-2xl border-t border-outline-variant/10 animate-in fade-in slide-in-from-top-2 duration-300 z-[100] ${
              isScrolled ? 'bg-white/95 backdrop-blur-md' : 'bg-white'
            }`}
            onMouseEnter={() => handleMouseEnter(hoveredCategory)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="absolute -top-10 left-0 w-full h-10 bg-transparent" />
            <div className="max-w-[1920px] mx-auto px-12 py-16 grid grid-cols-12 gap-12 text-on-surface">
              <div className="col-span-8 grid grid-cols-3 gap-y-14 gap-x-10">
                {megaMenuData[hoveredCategory]?.items.map((item) => (
                  <Link 
                    key={item.id}
                    href={`/category/${hoveredCategory}/${item.id}`}
                    className="group/sub flex items-center gap-6 hover:translate-x-3 transition-transform"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-surface-container-low flex items-center justify-center text-outline group-hover/sub:bg-primary group-hover/sub:text-white transition-all shadow-md">
                      <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                    </div>
                    <div>
                      <h5 className="text-[13px] font-black uppercase tracking-widest text-on-surface group-hover/sub:text-primary transition-colors leading-tight mb-1">
                        {(translations[lang].nav as any).subcategories[hoveredCategory][item.id]}
                      </h5>
                      <p className="text-[10px] font-black text-outline uppercase tracking-widest opacity-40 group-hover/sub:opacity-100 transition-opacity">Eng-Kinetics</p>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="col-span-4 relative rounded-[2.5rem] overflow-hidden aspect-[4/3] group/feat shadow-2xl shadow-primary/10 border border-outline-variant/5">
                <img 
                  src="https://lh3.googleusercontent.com/d/1vN_N1qI1L_I1L_I1L_I1L_I1L_I1L_I1" 
                  alt="Performance Drops" 
                  className="absolute inset-0 w-full h-full object-cover group-hover/feat:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-10 flex flex-col justify-end">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="h-1 w-8 bg-primary rounded-full"></div>
                        <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">
                          {navLinks.find(l => l.id === hoveredCategory)?.name} APEX
                        </span>
                    </div>
                    <h4 className="text-3xl font-black text-white italic uppercase tracking-tighter mb-6 leading-[0.95]">Precision Engineered Performance<br/>Drop v2.4</h4>
                    <Link href={navLinks.find(l => l.id === hoveredCategory)?.href || '#'} className="inline-flex self-start px-8 py-3 bg-primary-container text-on-primary-container text-[10px] font-black uppercase tracking-widest rounded-full hover:scale-110 active:scale-95 transition-all shadow-xl shadow-primary/20 hover:shadow-primary/40">
                        Shop Collection
                    </Link>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest border-t border-outline-variant/10 px-12 py-5 flex justify-between items-center text-outline">
                <div className="flex items-center gap-4">
                    <div className="w-1.5 h-1.5 bg-primary animate-pulse rounded-full"></div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Advanced Kinetic Lab Search: {navLinks.find(l => l.id === hoveredCategory)?.name}</span>
                </div>
                <div className="flex gap-8">
                    <span className="text-[10px] font-black text-primary hover:text-on-surface uppercase tracking-widest cursor-pointer transition-colors flex items-center gap-2">
                        <span className="material-symbols-outlined text-base">straighten</span> Size Guides
                    </span>
                    <span className="text-[10px] font-black text-primary hover:text-on-surface uppercase tracking-widest cursor-pointer transition-colors flex items-center gap-2">
                        <span className="material-symbols-outlined text-base">science</span> Atelier Lab Specs
                    </span>
                </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};
