'use client';

import React, { useEffect, useState } from 'react';
import { Footer } from '../../components/layout/Footer';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { useRouter } from 'next/navigation';
import { translations } from '../../i18n/translations';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { authService } from '../../services/authService';
import { setAuthenticated } from '../../store/slices/authSlice';
import { toast } from 'react-hot-toast';

export default function ProfilePage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { user, isAuthenticated, loading, isInitialized } = useSelector((state: RootState) => state.auth);
  const lang = useSelector((state: RootState) => state.ui.language);
  const t = translations[lang].profile;

  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isInitialized && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isInitialized, router]);

  const currentAddress = user?.addresses?.[0] || {
    street: '',
    ward: '',
    district: '',
    city: '',
  };

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      fullName: user?.profile.full_name || '',
      email: user?.email || '',
      phone: user?.profile.phone || '',
      dob: user?.profile.birthday?.split('T')[0] || '1992-05-14',
      street: currentAddress.street,
      ward: currentAddress.ward,
      district: currentAddress.district,
      city: currentAddress.city,
    }
  });

  // Update form when user data is re-hydrated
  useEffect(() => {
    if (user) {
      reset({
        fullName: user?.profile.full_name || '',
        email: user?.email || '',
        phone: user?.profile.phone || '',
        dob: user?.profile.birthday?.split('T')[0] || '1992-05-14',
        street: user?.addresses?.[0]?.street || '',
        ward: user?.addresses?.[0]?.ward || '',
        district: user?.addresses?.[0]?.district || '',
        city: user?.addresses?.[0]?.city || '',
      });
    }
  }, [user, reset]);

  if (!isInitialized || !isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
      </div>
    );
  }

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    
    const updatePromise = authService.updateProfile({
      full_name: data.fullName,
      phone: data.phone,
      addresses: [
        {
          street: data.street,
          ward: data.ward,
          district: data.district,
          city: data.city,
          is_default: true,
        },
      ],
    });

    toast.promise(updatePromise, {
      loading: 'Updating kinetic profile...',
      success: (updatedUser) => {
        dispatch(setAuthenticated({ user: updatedUser }));
        setIsEditing(false);
        setIsSubmitting(false);
        return 'Profile updated successfully!';
      },
      error: (err) => {
        setIsSubmitting(false);
        return err.message || 'Failed to update profile';
      },
    });
  };

  return (
    <>
      <main className="pt-12 pb-12 max-w-screen-2xl mx-auto px-6 md:px-12 bg-surface animate-in fade-in duration-700">
        {/* Back Link */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-outline hover:text-primary transition-colors group"
          >
            <span className="material-symbols-outlined text-xl group-hover:-translate-x-1 transition-transform">arrow_back</span>
            <span className="text-xs font-black uppercase tracking-widest">Back to Marketplace</span>
          </Link>
        </div>

        {/* User Header Section */}
        <header className="relative mb-12 overflow-hidden rounded-xl bg-surface-container-low p-8 md:p-12 flex flex-col md:flex-row items-center md:items-end gap-8 border border-outline-variant/5">
          <div className="relative group">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-primary p-1 bg-surface shadow-xl">
              <Image 
                src={user.profile.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuCfolbscroPFEipgzuC8DMv36lUpBpJySdXwL9ooEHCHTlwbTl6AZUGNjqR4Z9ZsQ-HbUKA87sV1JZX_zc44ayAZuXdBrVtFB51Gzk2DeegJYmW_VKVZt4D8tsXE5iCX0i6MVJeXt_gSt8JnBsBwxDIUIzDA8awQcuP0hPsHOmS5FqoVQ7eDwYqr6FP2_ZEwqclsUgNhKgnM4XEOy0IVtwdTgslX14Kh5JmS2IfWapNfSsb0bp7qLLQ-qSXtqNXGNyoB2P92Zuk61FJ"} 
                alt="Athlete Profile" 
                width={160}
                height={160}
                className="w-full h-full rounded-full object-cover" 
              />
            </div>
            <div className="absolute bottom-2 right-2 bg-primary p-2 rounded-full text-white cursor-pointer hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-sm">edit</span>
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
              <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter uppercase text-on-background">
                {user.profile.full_name}
              </h1>
              <span className="inline-flex items-center px-3 py-1 bg-primary-container text-on-primary-container text-[10px] font-black uppercase tracking-widest rounded-sm">
                {t.proMember}
              </span>
            </div>
            <p className="text-on-surface-variant font-medium mb-6 uppercase tracking-wider text-sm opacity-80">
              {t.eliteTier} {new Date(user.created_at).getFullYear()}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <div className="bg-surface-container-lowest px-6 py-3 rounded-lg shadow-sm border border-outline-variant/10">
                <span className="block text-[10px] uppercase tracking-widest text-on-surface-variant font-bold mb-1 opacity-70">
                  {t.availablePoints}
                </span>
                <span className="text-2xl font-black text-primary tracking-tight">12,450</span>
              </div>
              <div className="bg-surface-container-lowest px-6 py-3 rounded-lg shadow-sm border border-outline-variant/10">
                <span className="block text-[10px] uppercase tracking-widest text-on-surface-variant font-bold mb-1 opacity-70">
                  {t.rewardLevel}
                </span>
                <span className="text-2xl font-black text-primary tracking-tight">{t.goldElite}</span>
              </div>
            </div>
          </div>
          <div className="hidden lg:block absolute top-0 right-0 h-full w-1/3 btn-primary-gradient opacity-10" style={{ clipPath: 'polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%)' }}></div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3">
            <nav className="flex flex-col gap-2">
              <button className="flex items-center gap-4 px-6 py-4 rounded-lg bg-primary-container text-on-primary-container font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/10 transition-all active:scale-95 group">
                <span className="material-symbols-outlined group-hover:scale-110 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
                {t.info}
              </button>
              {[
                { label: t.security, icon: 'security' },
                { label: t.address, icon: 'import_contacts' },
                { label: t.payment, icon: 'payments' },
                { label: t.preferredSports, icon: 'fitness_center' }
              ].map((item) => (
                <button key={item.label} className="flex items-center gap-4 px-6 py-4 rounded-lg text-on-surface-variant font-bold text-xs uppercase tracking-widest text-left hover:bg-surface-container-low transition-all hover:text-primary active:scale-95">
                  <span className="material-symbols-outlined">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </nav>
            
            <div className="mt-12 p-6 rounded-xl bg-surface-container-highest/10 border border-outline-variant/15 backdrop-blur-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant mb-4 opacity-80">{t.trainingStats}</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-black mb-2 uppercase tracking-tighter">
                    <span>{t.weeklyGoal}</span>
                    <span className="text-primary font-black">85%</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className="h-full btn-primary-gradient shadow-glow" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-12">
            {/* Personal Information */}
            <section className="bg-surface-container-lowest rounded-xl p-8 md:p-10 shadow-xl shadow-on-surface/5 border border-outline-variant/10">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-6">
                  <div>
                    <h2 className="text-2xl font-black italic uppercase tracking-tighter text-on-background">{t.personalInfo}</h2>
                    <p className="text-sm text-on-surface-variant mt-1 font-medium opacity-80">{t.manageIdentity}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {!isEditing ? (
                      <button 
                        type="button"
                        onClick={() => setIsEditing(true)}
                        className="bg-surface-container-high text-on-surface-variant p-3 rounded-md hover:bg-primary/10 hover:text-primary transition-all active:scale-95 shadow-sm border border-outline-variant/10 flex items-center gap-2 group/edit"
                      >
                        <span className="material-symbols-outlined text-base group-hover/edit:rotate-12 transition-transform">edit</span>
                        <span className="text-[10px] font-black uppercase tracking-widest">{t.info}</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <button 
                          type="submit"
                          disabled={isSubmitting}
                          className={`btn-primary-gradient text-on-primary-container px-8 py-3 rounded-md font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-primary/20 flex items-center gap-3 ${isSubmitting ? 'opacity-70' : 'active:scale-95'}`}
                        >
                          <span className="material-symbols-outlined text-base">
                            {isSubmitting ? 'sync' : 'save'}
                          </span>
                          <span>{t.saveChanges}</span>
                        </button>
                        <button 
                          type="button"
                          onClick={() => {
                            setIsEditing(false);
                            reset();
                          }}
                          className="px-4 py-3 bg-surface-container-low text-on-surface-variant rounded-md text-[10px] font-black uppercase tracking-widest hover:bg-error/10 hover:text-error transition-all"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="group space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant ml-1 group-focus-within:text-primary transition-colors">
                        {t.fullName}
                    </label>
                    <input 
                      {...register('fullName')}
                      readOnly={!isEditing}
                      className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:ring-0 focus:border-primary transition-all py-4 px-4 rounded-t-xl font-bold tracking-tight text-on-background placeholder:text-outline-variant/40" 
                      type="text" 
                    />
                  </div>
                  <div className="group space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant ml-1 group-focus-within:text-primary transition-colors">
                        {t.email}
                    </label>
                    <input 
                      {...register('email')}
                      readOnly={true}
                      className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:ring-0 focus:border-primary transition-all py-4 px-4 rounded-t-xl font-bold tracking-tight text-on-background placeholder:text-outline-variant/40 opacity-70" 
                      type="email" 
                    />
                  </div>
                  <div className="group space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant ml-1 group-focus-within:text-primary transition-colors">
                        {t.phone}
                    </label>
                    <input 
                      {...register('phone')}
                      readOnly={!isEditing}
                      className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:ring-0 focus:border-primary transition-all py-4 px-4 rounded-t-xl font-bold tracking-tight text-on-background placeholder:text-outline-variant/40" 
                      type="tel" 
                    />
                  </div>
                  <div className="group space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant ml-1 group-focus-within:text-primary transition-colors">
                        {t.dob}
                    </label>
                    <input 
                      {...register('dob')}
                      readOnly={!isEditing}
                      className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:ring-0 focus:border-primary transition-all py-4 px-4 rounded-t-xl font-bold tracking-tight text-on-background" 
                      type="date" 
                    />
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-outline-variant/10">
                  <h3 className="text-lg font-black uppercase tracking-tighter text-on-background mb-8 flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-xl">location_on</span>
                    {t.addressInfo}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { name: 'street', label: t.street },
                      { name: 'ward', label: t.ward },
                      { name: 'district', label: t.district },
                      { name: 'city', label: t.city },
                    ].map((field) => (
                      <div key={field.name} className="group space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant ml-1 group-focus-within:text-primary transition-colors">
                            {field.label}
                        </label>
                        <input 
                          {...register(field.name as any)}
                          readOnly={!isEditing}
                          className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:ring-0 focus:border-primary transition-all py-4 px-4 rounded-t-xl font-bold tracking-tight text-on-background placeholder:text-outline-variant/40" 
                          placeholder={field.label}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </form>
            </section>

            {/* Athletic Profile */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-surface-container-lowest rounded-xl p-8 shadow-xl shadow-on-surface/5 border border-outline-variant/10 flex flex-col">
                <h2 className="text-xl font-black italic uppercase tracking-tighter text-on-background mb-6">{t.primarySports}</h2>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-container text-on-primary-container rounded-full text-xs font-black uppercase tracking-widest border border-primary/20">
                    <span className="material-symbols-outlined text-lg">sports_tennis</span>
                    Badminton
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-container text-on-primary-container rounded-full text-xs font-black uppercase tracking-widest border border-primary/20">
                    <span className="material-symbols-outlined text-lg">kayaking</span>
                    Table Tennis
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-surface-container-low text-on-surface-variant rounded-full text-xs font-black uppercase tracking-widest border border-outline-variant/15 cursor-pointer hover:border-primary/50 hover:text-primary transition-all active:scale-95">
                    <span className="material-symbols-outlined text-lg">add</span>
                    {t.addSport}
                  </span>
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-8 shadow-xl shadow-on-surface/5 border border-outline-variant/10">
                <h2 className="text-xl font-black italic uppercase tracking-tighter text-on-background mb-6">{t.skillLevel}</h2>
                <div className="space-y-4">
                  <label className="flex items-center gap-4 p-4 rounded-xl border border-primary bg-primary/5 cursor-pointer hover:bg-primary/10 transition-all group">
                    <div className="w-5 h-5 rounded-full border-4 border-primary bg-white group-hover:scale-110 transition-transform"></div>
                    <div className="flex-1">
                      <span className="block font-black uppercase text-xs tracking-widest text-primary">{t.pro}</span>
                      <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold opacity-70">{t.proSub}</span>
                    </div>
                  </label>
                  <label className="flex items-center gap-4 p-4 rounded-xl border border-outline-variant/20 hover:border-primary/40 transition-all cursor-pointer group">
                    <div className="w-5 h-5 rounded-full border-2 border-outline-variant bg-white group-hover:scale-110 transition-transform"></div>
                    <div className="flex-1">
                      <span className="block font-black uppercase text-xs tracking-widest text-on-surface-variant">{t.intermediate}</span>
                      <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold opacity-60">{t.intermediateSub}</span>
                    </div>
                  </label>
                </div>
              </div>
            </section>

            {/* Achievement Gallery */}
            <section>
              <div className="flex items-center gap-6 mb-8">
                <h2 className="text-2xl font-black italic uppercase tracking-tighter text-on-background">{t.achievements}</h2>
                <div className="h-px flex-1 bg-outline-variant/20"></div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { title: t.streak, sub: t.streakSub, icon: 'workspace_premium', active: true },
                  { title: t.energy, sub: t.energySub, icon: 'bolt', active: true },
                  { title: t.verified, sub: t.verifiedSub, icon: 'verified', active: true },
                  { title: t.upcoming, sub: t.upcomingSub, icon: 'lock', active: false }
                ].map((badge, idx) => (
                  <div 
                    key={badge.title} 
                    className={`p-8 rounded-2xl flex flex-col items-center text-center group cursor-pointer transition-all duration-300 ${
                      badge.active 
                      ? 'bg-surface-container-low hover:bg-primary-container shadow-lg shadow-on-surface/5' 
                      : 'bg-surface-container-low/30 border-2 border-dashed border-outline-variant/30 opacity-60 grayscale'
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-xl transition-all duration-500 ${
                      badge.active 
                      ? 'bg-white text-primary group-hover:scale-110 group-hover:rotate-[10deg]' 
                      : 'border-2 border-dashed border-outline-variant text-outline'
                    }`}>
                      <span className="material-symbols-outlined text-4xl" style={badge.active ? { fontVariationSettings: "'FILL' 1" } : {}}>{badge.icon}</span>
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] mb-2 ${badge.active ? 'text-on-surface-variant group-hover:text-primary transition-colors' : 'text-outline'}`}>
                        {badge.title}
                    </span>
                    <span className={`text-xs font-black uppercase tracking-tight leading-tight ${badge.active ? 'text-on-background group-hover:text-on-primary-container transition-colors' : 'text-outline'}`}>
                        {badge.sub}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
