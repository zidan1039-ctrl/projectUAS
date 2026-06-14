/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import MobileFrame from './components/MobileFrame';
import HomeView from './components/HomeView';
import ExploreView from './components/ExploreView';
import ActivityView from './components/ActivityView';
import EmergencyView from './components/EmergencyView';
import ServiceView from './components/ServiceView';
import CommunityView from './components/CommunityView';
import HealthView from './components/HealthView';
import EducationView from './components/EducationView';
import ProfileView from './components/ProfileView';
import LoginView from './components/LoginView';

import {
  PRODUCTS,
  SERVICES,
  EVENTS,
  COMMUNITIES,
  COURSES,
  DOCTORS,
  CLINICS,
} from './data';
import { UserRole, Product, ServiceProvider, CitizenEvent, CommunityClub, EducationCourse, Doctor, Transaction, ActiveSOS } from './types';

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx_init_1',
    type: 'Beli UMKM',
    itemName: 'Keripik Pisang Bu Sari',
    price: 15000,
    date: '12 Okt 09:15',
    status: 'Selesai',
  },
  {
    id: 'tx_init_2',
    type: 'Booking Jasa',
    itemName: 'Servis AC oleh Pak Slamet',
    price: 75000,
    date: '13 Okt 14:02',
    status: 'Selesai',
  }
];

export default function App() {
  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('nh_is_logged_in') === 'true';
  });
  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem('nh_user_name') || 'Muhammad Zidan';
  });
  const [userAvatar, setUserAvatar] = useState<string>(() => {
    return localStorage.getItem('nh_user_avatar') || 'https://images.unsplash.com/photo-1534527741775-53994a69daeb?w=100&h=100&fit=crop&crop=face';
  });
  const [userLocation, setUserLocation] = useState<string>(() => {
    return localStorage.getItem('nh_user_location') || 'Sentul, Bogor';
  });

  // Navigation State
  // Valid views: 'home', 'eksplor', 'aktivitas', 'bantuan_cepat', 'jasa_lokal', 'komunitas', 'pendidikan', 'kesehatan', 'profil'
  const [currentTab, setCurrentTab] = useState<string>('home');

  // Application Data States (re-hydrating from localStorage if present)
  const [activeRole, setActiveRole] = useState<UserRole>(() => {
    return (localStorage.getItem('nh_active_role') as UserRole) || 'Warga';
  });
  const [products, setProducts] = useState<Product[]>([]);
  const [services, setServices] = useState<ServiceProvider[]>([]);
  const [events, setEvents] = useState<CitizenEvent[]>([]);
  const [communities, setCommunities] = useState<CommunityClub[]>([]);
  const [courses, setCourses] = useState<EducationCourse[]>([]);
  const [doctors] = useState<Doctor[]>(DOCTORS);
  const [clinics] = useState(CLINICS);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeSOS, setActiveSOS] = useState<ActiveSOS>({ active: false, type: null, timestamp: '' });

  // UI state overlays
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync activeRole with local storage
  useEffect(() => {
    localStorage.setItem('nh_active_role', activeRole);
  }, [activeRole]);

  // Initialize and Seed Data
  useEffect(() => {
    const cachedProducts = localStorage.getItem('nh_products');
    const cachedServices = localStorage.getItem('nh_services');
    const cachedEvents = localStorage.getItem('nh_events');
    const cachedCommunities = localStorage.getItem('nh_communities');
    const cachedCourses = localStorage.getItem('nh_courses');
    const cachedTransactions = localStorage.getItem('nh_transactions');
    const cachedSOS = localStorage.getItem('nh_sos');

    setProducts(cachedProducts ? JSON.parse(cachedProducts) : PRODUCTS);
    setServices(cachedServices ? JSON.parse(cachedServices) : SERVICES);
    setEvents(cachedEvents ? JSON.parse(cachedEvents) : EVENTS);
    setCommunities(cachedCommunities ? JSON.parse(cachedCommunities) : COMMUNITIES);
    setCourses(cachedCourses ? JSON.parse(cachedCourses) : COURSES);
    setTransactions(cachedTransactions ? JSON.parse(cachedTransactions) : INITIAL_TRANSACTIONS);
    setActiveSOS(cachedSOS ? JSON.parse(cachedSOS) : { active: false, type: null, timestamp: '' });
  }, []);

  // Save states helper
  const saveToLocal = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // 1. Reset all simulated data back to initial mocks
  const resetAllData = () => {
    localStorage.clear();
    setProducts(PRODUCTS);
    setServices(SERVICES);
    setEvents(EVENTS);
    setCommunities(COMMUNITIES);
    setCourses(COURSES);
    setTransactions(INITIAL_TRANSACTIONS);
    setActiveSOS({ active: false, type: null, timestamp: '' });
    setCurrentTab('home');
    
    // Auth Reset
    setIsLoggedIn(false);
    setUserName('Muhammad Zidan');
    setUserAvatar('https://images.unsplash.com/photo-1534527741775-53994a69daeb?w=100&h=100&fit=crop&crop=face');
    setUserLocation('Sentul, Bogor');
    setActiveRole('Warga');

    showToast('Semua data simulasi & sesi berhasil di-reset!');
  };

  // Auth Handlers
  const handleLoginSuccess = (user: { name: string; avatar: string; location: string; role: UserRole }) => {
    setIsLoggedIn(true);
    setUserName(user.name);
    setUserAvatar(user.avatar);
    setUserLocation(user.location);
    setActiveRole(user.role);
    localStorage.setItem('nh_is_logged_in', 'true');
    localStorage.setItem('nh_user_name', user.name);
    localStorage.setItem('nh_user_avatar', user.avatar);
    localStorage.setItem('nh_user_location', user.location);
    localStorage.setItem('nh_active_role', user.role);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.setItem('nh_is_logged_in', 'false');
    showToast('Sesi Berakhir. Anda telah keluar dari NusaHub.');
  };

  // 2. Buy Product Handler
  const handleBuyProduct = (product: Product) => {
    const timestamp = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      itemName: product.name,
      price: product.price,
      type: 'Beli UMKM',
      date: timestamp,
      status: 'Selesai',
    };

    const updatedTxs = [...transactions, newTx];
    setTransactions(updatedTxs);
    saveToLocal('nh_transactions', updatedTxs);
    showToast(`Pesanan Sukses: ${product.name} dibeli dari ${product.seller}! Bagian RT04 terkonfirmasi.`);
  };

  // 3. Quick Booking service helper
  const handleQuickBookService = (service: ServiceProvider) => {
    const timestamp = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      itemName: `Booking: ${service.name} (${service.title})`,
      price: service.price,
      type: 'Booking Jasa',
      date: timestamp,
      status: 'Selesai',
    };

    const updatedTxs = [...transactions, newTx];
    setTransactions(updatedTxs);
    saveToLocal('nh_transactions', updatedTxs);
    showToast(`Booking Sukses: ${service.name} akan tiba segera sesuai jadwal.`);
  };

  // 4. Register community events (Attendance)
  const handleRegisterEvent = (eventId: string) => {
    const updatedEvents = events.map((e) => {
      if (e.id === eventId) {
        return { ...e, registered: true, membersAvatars: [...e.membersAvatars, 'https://lh3.googleusercontent.com/a/default-user=s48-c'] };
      }
      return e;
    });

    setEvents(updatedEvents);
    saveToLocal('nh_events', updatedEvents);
    showToast('Terima kasih! Kehadiran Anda dicatat di Agenda RT.');
  };

  // 5. Join Group Community
  const handleJoinCommunity = (clubId: string) => {
    const updatedClubs = communities.map((c) => {
      if (c.id === clubId) {
        return { ...c, joined: true, membersCount: c.membersCount + 1 };
      }
      return c;
    });

    setCommunities(updatedClubs);
    saveToLocal('nh_communities', updatedClubs);
    showToast('Anda berhasil bergabung ke grup komunitas warga!');
  };

  // 6. Create custom new community group
  const handleCreateCommunity = (newClub: Omit<CommunityClub, 'id' | 'joined'>) => {
    const created: CommunityClub = {
      id: `club_${Date.now()}`,
      ...newClub,
      joined: true,
    };

    const updated = [...communities, created];
    setCommunities(updated);
    saveToLocal('nh_communities', updated);
    showToast(`Komunitas "${created.name}" berhasil didaftarkan di RW 05!`);
  };

  // 7. Active Quick Emergency panic button (SOS)
  const handleTriggerSOS = (type: 'Medis' | 'Keamanan' | 'Kebakaran' | 'Lapor Warga') => {
    const timestamp = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    const activeState: ActiveSOS = { active: true, type, timestamp };
    setActiveSOS(activeState);
    saveToLocal('nh_sos', activeState);

    // Save also as automated zero audit trace transaction log
    const txDate = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newTx: Transaction = {
      id: `sos_${Date.now()}`,
      itemName: `Sinyal Darurat: ${type}`,
      price: 0,
      type: 'Booking Jasa',
      date: txDate,
      status: 'Selesai',
    };

    const updatedTxs = [...transactions, newTx];
    setTransactions(updatedTxs);
    saveToLocal('nh_transactions', updatedTxs);

    showToast(`🚨 Alarm Darurat ${type} Terkirim ke Polsek & Tetangga terdekat!`);
  };

  const handleClearSOS = () => {
    const cleared: ActiveSOS = { active: false, type: null, timestamp: '' };
    setActiveSOS(cleared);
    saveToLocal('nh_sos', cleared);
    showToast('Sinyal darurat dibatalkan. Aman terkendali.');
  };

  // 8. Book community clinic doctor
  const handleBookDoctor = (doc: Doctor, dateSlot: string) => {
    const timestamp = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newTx: Transaction = {
      id: `doc_${Date.now()}`,
      itemName: `Klinik: ${doc.name} (${dateSlot})`,
      price: 0,
      type: 'Booking Dokter',
      date: timestamp,
      status: 'Selesai',
    };

    const updated = [...transactions, newTx];
    setTransactions(updated);
    saveToLocal('nh_transactions', updated);
    showToast(`Janji diperiksa dengan ${doc.name} dikonfirmasi pada ${dateSlot}.`);
  };

  // 9. Register subsidized citizen programs
  const handleApplyCourse = (course: EducationCourse) => {
    const timestamp = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newTx: Transaction = {
      id: `edu_${Date.now()}`,
      itemName: `Kursus: ${course.title}`,
      price: course.price,
      type: 'Rekomendasi Kursus',
      date: timestamp,
      status: 'Selesai',
    };

    const updated = [...transactions, newTx];
    setTransactions(updated);
    saveToLocal('nh_transactions', updated);
    showToast(`Kursus: "${course.title}" terdaftar! Mulai belajar offline besok.`);
  };

  // Filter Search strings initialized inside app boundaries
  const [searchQuery, setSearchQuery] = useState('');

  // View router portal
  const renderCurrentView = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomeView
            userName={userName}
            userAvatar={userAvatar}
            userLocation={userLocation}
            products={products}
            services={services}
            events={events}
            onNavigate={setCurrentTab}
            onBuyProduct={handleBuyProduct}
            onQuickBookService={handleQuickBookService}
            onEventDetail={(evt) => {
              setCurrentTab('aktivitas');
              handleRegisterEvent(evt.id);
            }}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        );
      case 'eksplor':
        return (
          <ExploreView
            products={products}
            onBuyProduct={handleBuyProduct}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        );
      case 'jasa_lokal':
        return (
          <ServiceView
            services={services}
            onBookService={handleQuickBookService}
            onQuickBookService={handleQuickBookService}
          />
        );
      case 'aktivitas':
        return (
          <ActivityView
            events={events}
            onRegisterEvent={handleRegisterEvent}
            onEventDetail={(evt) => handleRegisterEvent(evt.id)}
          />
        );
      case 'bantuan_cepat':
        return (
          <EmergencyView
            onTriggerSOS={handleTriggerSOS}
            activeSOS={activeSOS}
            onClearSOS={handleClearSOS}
          />
        );
      case 'komunitas':
        return (
          <CommunityView
            communities={communities}
            onJoinCommunity={handleJoinCommunity}
            onCreateCommunity={handleCreateCommunity}
          />
        );
      case 'pendidikan':
        return (
          <EducationView
            courses={courses}
            onApplyCourse={handleApplyCourse}
          />
        );
      case 'kesehatan':
        return (
          <HealthView
            doctors={doctors}
            clinics={clinics}
            onBookDoctor={handleBookDoctor}
            onCallAmbulance={() => handleTriggerSOS('Medis')}
            onNavigate={setCurrentTab}
          />
        );
      case 'profil':
        return (
          <ProfileView
            userName={userName}
            userAvatar={userAvatar}
            userLocation={userLocation}
            activeRole={activeRole}
            setActiveRole={setActiveRole}
            transactions={transactions}
            events={events}
            communities={communities}
            onLogout={handleLogout}
          />
        );
      default:
        return (
          <div className="flex-grow flex items-center justify-center p-6 text-slate-500 font-sans text-xs">
            Laman Sedang Dikembangkan...
          </div>
        );
    }
  };

  return (
    <MobileFrame activeRole={activeRole} setActiveRole={setActiveRole} resetAllData={resetAllData}>
      {/* Dynamic Main Applet Portal wrapper */}
      <div className="flex-grow flex flex-col relative overflow-hidden bg-slate-50">
        
        {/* Render actual content screen panel or Login filter */}
        {!isLoggedIn ? (
          <LoginView onLoginSuccess={handleLoginSuccess} />
        ) : (
          <>
            {renderCurrentView()}

            {/* SOS Panic Overlay ring when active */}
            {activeSOS.active && (
              <div className="absolute top-12 right-14 z-[201] pointer-events-none select-none">
                <span className="flex h-3.5 w-3.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-650 bg-red-650 bg-red-600"></span>
                </span>
              </div>
            )}

            {/* Dynamic Super-App Bottom Bar Navigation */}
            <nav className="absolute bottom-0 left-0 right-0 h-[64px] bg-white border-t border-gray-100 flex items-center justify-around z-50 px-2 select-none shadow-[0_-5px_15px_rgba(0,0,0,0.03)] shrink-0">
              
              <button
                onClick={() => {
                  setSearchQuery('');
                  setCurrentTab('home');
                }}
                className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer flex-1 h-full py-1 ${
                  currentTab === 'home' ? 'text-green-700' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <span className="material-symbols-outlined text-[23px]" style={currentTab === 'home' ? { fontVariationSettings: "'FILL' 1" } : {}}>
                  home
                </span>
                <span className="text-[8.5px] font-bold tracking-tight">Beranda</span>
              </button>

              <button
                onClick={() => {
                  setSearchQuery('');
                  setCurrentTab('eksplor');
                }}
                className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer flex-1 h-full py-1 ${
                  currentTab === 'eksplor' ? 'text-green-700' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <span className="material-symbols-outlined text-[23px]" style={currentTab === 'eksplor' ? { fontVariationSettings: "'FILL' 1" } : {}}>
                  explore
                </span>
                <span className="text-[8.5px] font-bold tracking-tight text-center">Eksplor</span>
              </button>

              {/* Special SOS Red Center button */}
              <button
                onClick={() => setCurrentTab('bantuan_cepat')}
                className={`flex flex-col items-center justify-center -mt-6 cursor-pointer flex-1 bg-red-600 text-white rounded-full w-14 h-14 shadow-lg border-2 border-white select-none relative group active:scale-95 transition-transform z-52 ${
                  activeSOS.active ? 'animate-pulse bg-red-700 font-black' : ''
                }`}
              >
                <span className="material-symbols-outlined text-[26px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  emergency
                </span>
                {activeSOS.active && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-yellow-400 rounded-full animate-ping"></span>
                )}
              </button>

              <button
                onClick={() => setCurrentTab('aktivitas')}
                className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer flex-1 h-full py-1 ${
                  currentTab === 'aktivitas' ? 'text-green-700' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <span className="material-symbols-outlined text-[23px]" style={currentTab === 'aktivitas' ? { fontVariationSettings: "'FILL' 1" } : {}}>
                  calendar_month
                </span>
                <span className="text-[8.5px] font-bold tracking-tight text-center">Agenda</span>
              </button>

              <button
                onClick={() => {
                  setCurrentTab('profil');
                }}
                className={`flex flex-col items-center justify-center gap-0.5 cursor-pointer flex-1 h-full py-1 ${
                  currentTab === 'profil' ? 'text-green-700' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <span className="material-symbols-outlined text-[23px]" style={currentTab === 'profil' ? { fontVariationSettings: "'FILL' 1" } : {}}>
                  account_circle
                </span>
                <span className="text-[8.5px] font-bold tracking-tight">Profil</span>
              </button>

            </nav>
          </>
        )}

        {/* Global Toast Alert banner inside the device frame */}
        {toastMessage && (
          <div className="absolute top-14 left-4 right-4 z-[202] bg-slate-900/95 backdrop-blur text-white p-3 rounded-xl shadow-xl border border-slate-700/60 flex items-center justify-between gap-2.5 animate-slide-down">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-green-400 font-semibold text-lg leading-none">check_circle</span>
              <p className="text-[10px] sm:text-xs font-semibold leading-relaxed font-sans text-left">{toastMessage}</p>
            </div>
            <button
              onClick={() => setToastMessage(null)}
              className="text-slate-400 hover:text-white shrink-0"
            >
              <span className="material-symbols-outlined text-xs leading-none">close</span>
            </button>
          </div>
        )}

      </div>
    </MobileFrame>
  );
}
