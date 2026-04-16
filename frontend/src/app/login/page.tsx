'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { authService } from '../../services/authService';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { setAuthenticated, setError, setLoading } from '../../store/slices/authSlice';
import { RootState } from '../../store';
import { translations } from '../../i18n/translations';
import { LanguageSwitcher } from '../../components/LanguageSwitcher';
import { toast } from 'react-hot-toast';

// --- SCHEMAS ---
const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;
type RegisterFormValues = z.infer<typeof registerSchema>;

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  
  // Translation Access
  const lang = useSelector((state: RootState) => state.ui.language);
  const t = translations[lang];

  // Tab Management
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'register') {
      setActiveTab('register');
    }
  }, [searchParams]);

  // --- FORMS ---
  const {
    register: loginReg,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const {
    register: signupReg,
    handleSubmit: handleSignupSubmit,
    formState: { errors: signupErrors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  // --- SUBMIT HANDLERS ---
  const onLoginSubmit = async (data: LoginFormValues) => {
    dispatch(setLoading(true));
    try {
      await authService.login({
        email: data.email,
        password: data.password,
      });
      const user = await authService.getProfile();
      dispatch(setAuthenticated({ user }));
      router.push('/');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const onSignupSubmit = async (data: RegisterFormValues) => {
    dispatch(setLoading(true));
    try {
      await authService.register({
        email: data.email,
        password: data.password,
        full_name: data.fullName,
        phone: data.phone,
      });
      toast.success(lang === 'vi' ? 'Đăng ký thành công! Vui lòng đăng nhập.' : 'Registration successful! Please log in.');
      setActiveTab('login');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <main className="h-screen flex flex-col md:flex-row bg-background text-on-surface font-body antialiased overflow-hidden">
      {/* Left Column: Kinetic Hero Panel */}
      <section className="hidden md:flex md:w-3/5 lg:w-2/3 relative overflow-hidden bg-inverse-surface border-r border-outline-variant/10">
        <Image 
          src="/images/auth_hero.jpg" 
          alt="CNSport Elite Performance" 
          fill
          className="object-cover opacity-60 mix-blend-luminosity scale-110" 
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-inverse-surface via-transparent to-transparent opacity-90"></div>
        <div className="relative z-10 p-16 flex flex-col justify-between h-full w-full">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container text-4xl">bolt</span>
            <h1 className="font-headline font-black text-3xl text-white tracking-tighter uppercase italic">CNSport</h1>
          </div>
          <div className="max-w-2xl">
            <h2 className="font-headline text-7xl font-extrabold text-white tracking-tighter leading-[0.9] mb-6 uppercase">
              {t.hero.beyond} <br /> <span className="text-primary-container">{t.hero.limits}</span>
            </h2>
            <p className="font-body text-surface-variant text-lg max-w-md border-l-4 border-primary-container pl-6 leading-relaxed">
              {t.hero.description}
            </p>
          </div>
          <div className="flex gap-12 items-center">
            <div className="flex flex-col">
              <span className="font-headline text-primary-container text-4xl font-black italic">500+</span>
              <span className="text-surface-variant text-xs uppercase tracking-widest font-bold opacity-80">{t.hero.eliteAthletes}</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-primary-container text-4xl font-black italic">15K+</span>
              <span className="text-surface-variant text-xs uppercase tracking-widest font-bold opacity-80">{t.hero.activeCommunity}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Right Column: Dynamic Form Panel */}
      <section className="flex-1 flex flex-col bg-surface-container-lowest z-20 shadow-2xl relative h-full overflow-y-auto">
        <div className="px-8 py-12 md:px-12 md:py-20 lg:px-16 flex flex-col max-w-xl mx-auto w-full">
          {/* Header with Language Switcher */}
          <div className="flex justify-between items-start mb-12">
            <div>
              <h3 className="font-headline text-4xl font-black text-on-surface tracking-tighter mb-2 uppercase italic leading-none">{t.auth.greetings}</h3>
              <p className="text-on-surface-variant font-medium">{t.auth.subGreetings}</p>
            </div>
            <LanguageSwitcher />
          </div>

          {/* TAB SWITCHER */}
          <div className="flex border-b border-outline-variant/20 mb-10 gap-8">
            <button 
              onClick={() => setActiveTab('login')}
              className={`pb-4 text-sm font-bold tracking-widest uppercase transition-all duration-300 border-b-2 ${activeTab === 'login' ? 'border-primary text-primary' : 'border-transparent text-outline hover:text-primary'}`}
            >
              {t.auth.signIn}
            </button>
            <button 
              onClick={() => setActiveTab('register')}
              className={`pb-4 text-sm font-bold tracking-widest uppercase transition-all duration-300 border-b-2 ${activeTab === 'register' ? 'border-primary text-primary' : 'border-transparent text-outline hover:text-primary'}`}
            >
              {t.auth.signUp}
            </button>
          </div>

          {/* DYNAMIC FORM */}
          {activeTab === 'login' ? (
            <form onSubmit={handleLoginSubmit(onLoginSubmit)} className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="group relative">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2 group-focus-within:text-primary transition-colors">
                  {t.auth.emailLabel}
                </label>
                <input 
                  {...loginReg('email')}
                  className="w-full bg-surface-container-low border-0 border-b-2 border-transparent py-4 px-4 rounded-t-xl text-on-surface placeholder:text-outline font-bold tracking-tight transition-all duration-300 input-focus-accent" 
                  placeholder={t.auth.emailPlaceholder} 
                  type="text" 
                />
                {loginErrors.email && <p className="text-error text-xs mt-1">{loginErrors.email.message}</p>}
              </div>

              <div className="group relative">
                <div className="flex justify-between items-end mb-2">
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest group-focus-within:text-primary transition-colors">
                    {t.auth.passwordLabel}
                  </label>
                  <a className="text-[10px] font-bold text-primary uppercase tracking-wider hover:opacity-70" href="#">{t.auth.forgotPassword}</a>
                </div>
                <input 
                  {...loginReg('password')}
                  className="w-full bg-surface-container-low border-0 border-b-2 border-transparent py-4 px-4 rounded-t-xl text-on-surface placeholder:text-outline font-bold tracking-tight transition-all duration-300 input-focus-accent" 
                  placeholder={t.auth.passwordPlaceholder} 
                  type="password" 
                />
                {loginErrors.password && <p className="text-error text-xs mt-1">{loginErrors.password.message}</p>}
              </div>

              <div className="flex items-center gap-3">
                <input className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary-container cursor-pointer" type="checkbox" />
                <span className="text-sm font-medium text-on-surface-variant">{t.auth.rememberMe}</span>
              </div>

              <div className="pt-4 space-y-4">
                <button 
                  className="w-full py-5 btn-primary-gradient text-on-primary-container font-black text-sm uppercase tracking-[0.2em] rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2" 
                  type="submit"
                >
                  {t.auth.btnSignIn}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit(onSignupSubmit)} className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
              <div className="group">
                <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-2 px-1 group-focus-within:text-primary transition-colors">{t.auth.fullNameLabel}</label>
                <input
                  {...signupReg('fullName')}
                  className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 px-4 py-4 rounded-t-xl transition-all font-bold tracking-tight placeholder:text-outline-variant/50"
                  placeholder={t.auth.fullNamePlaceholder}
                  type="text"
                />
                {signupErrors.fullName && <p className="text-error text-xs mt-1">{signupErrors.fullName.message}</p>}
              </div>

              <div className="group">
                <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-2 px-1 group-focus-within:text-primary transition-colors">{t.auth.emailLabel}</label>
                <input
                  {...signupReg('email')}
                  className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 px-4 py-4 rounded-t-xl transition-all font-bold tracking-tight placeholder:text-outline-variant/50"
                  placeholder={t.auth.emailPlaceholder}
                  type="email"
                />
                {signupErrors.email && <p className="text-error text-xs mt-1">{signupErrors.email.message}</p>}
              </div>

              <div className="group">
                <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-2 px-1 group-focus-within:text-primary transition-colors">{t.auth.phoneLabel}</label>
                <input
                  {...signupReg('phone')}
                  className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 px-4 py-4 rounded-t-xl transition-all font-bold tracking-tight placeholder:text-outline-variant/50"
                  placeholder={t.auth.phonePlaceholder}
                  type="tel"
                />
                {signupErrors.phone && <p className="text-error text-xs mt-1">{signupErrors.phone.message}</p>}
              </div>

              <div className="group">
                <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-2 px-1 group-focus-within:text-primary transition-colors">{t.auth.createPasswordLabel}</label>
                <input
                  {...signupReg('password')}
                  className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 px-4 py-4 rounded-t-xl transition-all font-bold tracking-tight placeholder:text-outline-variant/50"
                  placeholder={t.auth.passwordPlaceholder}
                  type="password"
                />
                {signupErrors.password && <p className="text-error text-xs mt-1">{signupErrors.password.message}</p>}
              </div>

              {/* Visual Performance Pillars */}
              <div className="pt-4">
                <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-4 px-1">{t.auth.trainingFocus}</label>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { name: t.auth.pillars.endurance, icon: 'timer' },
                    { name: t.auth.pillars.strength, icon: 'fitness_center' },
                    { name: t.auth.pillars.precision, icon: 'track_changes' },
                    { name: t.auth.pillars.data, icon: 'monitoring' }
                  ].map((pillar) => (
                    <div 
                      key={pillar.name} 
                      className="flex flex-col items-center space-y-2 p-3 rounded-xl border border-outline-variant/15 hover:bg-surface-container-low transition-all cursor-pointer group/pill"
                    >
                      <span className="material-symbols-outlined text-secondary group-hover/pill:text-primary">{pillar.icon}</span>
                      <span className="text-[8px] font-black uppercase tracking-tighter text-outline group-hover/pill:text-primary">{pillar.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <button 
                  className="btn-primary-gradient w-full py-5 rounded-xl text-on-primary font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all duration-150" 
                  type="submit"
                >
                  {t.auth.btnSignUp}
                </button>
              </div>
            </form>
          )}

          {/* Social Access Divider */}
          <div className="relative my-10 flex items-center">
            <div className="flex-grow border-t border-outline-variant/20"></div>
            <span className="flex-shrink mx-4 text-xs font-bold text-outline uppercase tracking-widest">{t.auth.orConnect}</span>
            <div className="flex-grow border-t border-outline-variant/20"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 py-4 bg-surface-container border border-outline-variant/10 rounded-xl hover:bg-surface-container-high transition-colors group">
              <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHBT7SLYOQgFcPT-5o2ljtlFiXgdym8ybI8UnXVjL1kZ-xdYj1IeN9fYcVJLUr_m8bKXVYFqlnzdFODbIAEWexJ1KiVPgiYP3kgaxwNXVq5gCE4wWdVtq_q-8wVdrJTFyaMK1EGcJZwGFqjMetY753M_5JHRhOC8NMzeRQiFQyTaLwdStXX_Qe7NWQPmFMcSCaQe8aMA4KSTQyF7nfwCrU_CSxB81x4atZYlER6e8DLY0ViSAvz69MldFjzFTc6JsptYjdoc30hmKT" width={20} height={20} alt="Google" />
              <span className="text-xs font-bold uppercase tracking-widest">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 py-4 bg-surface-container border border-outline-variant/10 rounded-xl hover:bg-surface-container-high transition-colors group">
              <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary">social_leaderboard</span>
              <span className="text-xs font-bold uppercase tracking-widest">Facebook</span>
            </button>
          </div>
          
          <div className="mt-auto pt-12 flex justify-center gap-6">
            <a className="text-[10px] font-bold text-outline uppercase tracking-tighter hover:text-primary" href="#">{t.auth.privacy}</a>
            <a className="text-[10px] font-bold text-outline uppercase tracking-tighter hover:text-primary" href="#">{t.auth.terms}</a>
            <a className="text-[10px] font-bold text-outline uppercase tracking-tighter hover:text-primary" href="#">{t.auth.support}</a>
          </div>
        </div>
      </section>
      
      {/* Visual Support Polish */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="w-14 h-14 bg-surface-container-highest text-primary flex items-center justify-center rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all">
          <span className="material-symbols-outlined">support_agent</span>
        </button>
      </div>
    </main>
  );
}
