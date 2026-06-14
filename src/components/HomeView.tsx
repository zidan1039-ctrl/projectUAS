/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product, ServiceProvider, CitizenEvent } from '../types';

interface HomeViewProps {
  userName: string;
  userAvatar: string;
  userLocation: string;
  products: Product[];
  services: ServiceProvider[];
  events: CitizenEvent[];
  onNavigate: (view: string) => void;
  onBuyProduct: (product: Product) => void;
  onQuickBookService: (service: ServiceProvider) => void;
  onEventDetail: (event: CitizenEvent) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function HomeView({
  userName,
  userAvatar,
  userLocation,
  products,
  services,
  events,
  onNavigate,
  onBuyProduct,
  onQuickBookService,
  onEventDetail,
  searchQuery,
  setSearchQuery,
}: HomeViewProps) {
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    onNavigate('eksplor');
  };

  const handleGridClick = (view: string) => {
    onNavigate(view);
  };

  return (
    <div className="flex-grow flex flex-col overflow-y-auto pb-28 text-slate-800">
      
      {/* Search Header Wrapper */}
      <div className="bg-white px-4 pb-4 shadow-sm border-b border-gray-100 sticky top-0 z-30">
        {/* Custom Greeting top bar */}
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full border border-green-200 overflow-hidden shadow-sm">
              <img
                src={userAvatar}
                alt="User Profile"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <h1 className="text-base font-bold text-green-700 leading-tight">
                Halo, {userName.split(' ')[0]} 👋
              </h1>
              <div className="flex items-center gap-0.5 text-xs text-slate-500">
                <span className="material-symbols-outlined text-[14px]">location_on</span>
                <span className="truncate max-w-[150px]">{userLocation}</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => onNavigate('profil')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-green-50 text-green-700 hover:bg-green-100 transition-colors relative"
          >
            <span className="material-symbols-outlined font-semibold">notifications</span>
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative mt-1">
          <div className="flex items-center h-11 w-full bg-slate-50 border border-green-100 rounded-xl px-3 gap-2 focus-within:border-green-600 focus-within:ring-1 focus-within:ring-green-600 transition-all">
            <span className="material-symbols-outlined text-green-700">search</span>
            <input
              type="text"
              className="bg-transparent border-none focus:outline-none focus:ring-0 w-full text-xs text-slate-800 placeholder-slate-400"
              placeholder="Cari UMKM, jasa, atau info..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
            />
            {localSearch && (
              <button
                type="button"
                onClick={() => setLocalSearch('')}
                className="text-slate-400 hover:text-slate-600"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="px-4 space-y-5 mt-4">
        
        {/* Public Warning Alert */}
        <div className="bg-red-50 text-red-900 px-3 py-2.5 rounded-xl flex items-start gap-2 border border-red-200/50 shadow-sm animate-pulse-slow">
          <span className="material-symbols-outlined text-red-600 text-[20px] shrink-0 mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>
            warning
          </span>
          <div className="flex-1">
            <p className="text-xs font-bold leading-tight">Waspada: Perbaikan Jalan di Jl. Ahmad Yani</p>
            <p className="text-[10px] text-red-700 leading-tight mt-0.5">Gunakan rute alternatif untuk menghindari kemacetan.</p>
          </div>
        </div>

        {/* Quick Grid Menu */}
        <div className="grid grid-cols-4 gap-y-4 gap-x-2 bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
          {[
            { tag: 'eksplor', label: 'Marketplace UMKM', icon: 'storefront', bg: 'bg-[#DCFCE7] text-green-700' },
            { tag: 'jasa_lokal', label: 'Jasa Lokal', icon: 'handyman', bg: 'bg-indigo-50 text-indigo-700' },
            { tag: 'komunitas', label: 'Layanan Komunitas', icon: 'groups', bg: 'bg-amber-50 text-amber-700' },
            { tag: 'sekitar_saya', label: 'Sekitar Saya', icon: 'explore', bg: 'bg-emerald-50 text-emerald-700' },
            { tag: 'pendidikan', label: 'Pendidikan', icon: 'school', bg: 'bg-blue-50 text-blue-700' },
            { tag: 'kesehatan', label: 'Kesehatan', icon: 'medical_services', bg: 'bg-red-50 text-red-700' },
            { tag: 'aktivitas', label: 'Event Warga', icon: 'event', bg: 'bg-pink-50 text-pink-700' },
            { tag: 'bantuan_cepat', label: 'Bantuan Cepat', icon: 'emergency', bg: 'bg-rose-50 text-red-600 font-extrabold shadow-sm ring-1 ring-red-200' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => handleGridClick(item.tag)}
              className="flex flex-col items-center gap-1.5 cursor-pointer group active:scale-95 transition-transform"
            >
              <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center shadow-xs transition-colors group-hover:brightness-95`}>
                <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
              </div>
              <span className="text-[10px] font-semibold text-center leading-tight tracking-tight text-slate-700 line-clamp-2 max-w-[70px]">
                {item.label}
              </span>
            </button>
          ))}
        </div>

        {/* UMKM Pilihan Section */}
        <section>
          <div className="flex justify-between items-center mb-2.5">
            <h2 className="font-bold text-sm text-slate-900">UMKM Pilihan</h2>
            <button onClick={() => onNavigate('eksplor')} className="text-green-700 font-bold text-xs hover:underline">
              Lihat Semua
            </button>
          </div>
          
          <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-none snap-x snap-mandatory">
            {products.slice(0, 2).map((item) => (
              <div
                key={item.id}
                className="min-w-[190px] w-[190px] bg-white rounded-xl shadow-xs border border-slate-100 flex flex-col snap-start overflow-hidden hover:shadow-sm transition-shadow"
              >
                <div className="h-28 w-full relative bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {item.isNew && (
                    <div className="absolute top-2 right-2 bg-amber-600 text-white px-2 py-0.5 rounded-full text-[9px] font-bold">
                      Baru
                    </div>
                  )}
                </div>
                
                <div className="p-2.5 flex flex-col flex-grow">
                  <h3 className="font-bold text-xs truncate text-slate-900 leading-snug">{item.name}</h3>
                  <div className="flex items-center gap-0.5 text-xs text-amber-500 mt-1">
                    <span className="material-symbols-outlined text-sm font-semibold" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-[10px] font-bold text-slate-600">{item.rating}</span>
                  </div>
                  
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-extrabold text-xs text-green-700">
                      Rp{item.price.toLocaleString('id-ID')}
                    </span>
                    <button
                      onClick={() => onBuyProduct(item)}
                      className="bg-green-700 hover:bg-green-800 text-white font-bold text-[10px] px-3.5 py-1 rounded-full shadow-xs active:scale-90 transition-transform"
                    >
                      Beli
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Community Citizen Activities (Aktivitas Warga) Section */}
        <section className="bg-green-50/50 -mx-4 px-4 py-4 border-y border-green-100/50">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-bold text-sm text-slate-900">Aktivitas Warga</h2>
            <button onClick={() => onNavigate('aktivitas')} className="text-green-700 font-bold text-xs hover:underline">
              Kalender
            </button>
          </div>
          
          <div className="space-y-2.5">
            {events.slice(0, 2).map((item) => (
              <div
                key={item.id}
                onClick={() => onEventDetail(item)}
                className="flex items-center gap-3 bg-white p-2.5 rounded-xl shadow-xs border border-slate-100 hover:bg-green-50/20 transition-colors cursor-pointer"
              >
                <div className="w-11 h-11 rounded-lg bg-indigo-50 text-indigo-700 flex flex-col items-center justify-center font-bold shrink-0">
                  <span className="text-[13px] leading-snug">{item.date}</span>
                  <span className="text-[8px] tracking-wider leading-none">{item.month}</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-xs text-slate-800 truncate">{item.title}</h4>
                  <p className="text-[10px] text-slate-500 truncate mt-0.5">{item.location} • {item.time}</p>
                </div>
                
                <span className="material-symbols-outlined text-slate-300">chevron_right</span>
              </div>
            ))}
          </div>
        </section>

        {/* Jasa Lokal Sekitar Section */}
        <section>
          <div className="flex justify-between items-center mb-2.5">
            <h2 className="font-bold text-sm text-slate-900">Jasa Lokal Sekitar</h2>
            <button onClick={() => onNavigate('jasa_lokal')} className="text-green-700 font-bold text-xs hover:underline">
              Lihat Semua
            </button>
          </div>
          
          <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-none snap-x snap-mandatory">
            {services.map((item) => (
              <div
                key={item.id}
                className="min-w-[240px] w-[240px] bg-white rounded-xl shadow-xs border border-slate-100 flex p-2.5 gap-2.5 snap-start hover:shadow-sm transition-shadow"
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="flex flex-col flex-1 min-w-0">
                  <h3 className="font-bold text-xs text-slate-900 truncate leading-snug">{item.name} {item.title}</h3>
                  <div className="flex items-center gap-0.5 text-amber-500 text-xs mt-0.5">
                    <span className="material-symbols-outlined text-xs leading-none" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-[9px] font-bold text-slate-600">{item.rating} ({item.reviewsCount}+)</span>
                  </div>
                  <div className="flex items-center gap-0.5 text-slate-400 text-xs mt-0.5 mb-1.5 label-md">
                    <span className="material-symbols-outlined text-[12px]">location_on</span>
                    <span className="text-[9px] truncate">{item.distance} dari Anda</span>
                  </div>
                  
                  <button
                    onClick={() => onQuickBookService(item)}
                    className="bg-green-700 hover:bg-green-800 text-white font-bold text-[10px] py-1 rounded-full w-full active:scale-95 transition-transform"
                  >
                    Booking
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Map Preview Section */}
        <section className="pb-4">
          <div className="flex justify-between items-center mb-2.5">
            <h2 className="font-bold text-sm text-slate-900">Sekitar Saya</h2>
            <div className="flex gap-1.5">
              <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 px-2 py-0.5 rounded-full text-[9px] font-semibold">
                <span className="w-1 h-1 bg-green-700 rounded-full"></span> UMKM
              </span>
              <span className="inline-flex items-center gap-1 bg-red-50 text-red-600 px-2 py-0.5 rounded-full text-[9px] font-semibold">
                <span className="w-1 h-1 bg-red-600 rounded-full"></span> Klinik
              </span>
            </div>
          </div>
          
          <div
            onClick={() => onNavigate('sekitar_saya')}
            className="h-36 w-full rounded-2xl relative overflow-hidden shadow-xs border border-slate-200 cursor-pointer group"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwQydR7rhZ8AIFYQQgoDvXwpMz69MY_eT9fdBRyMfkMa6ztQY5eUqZybrS9Q0BIED3QLNvfyvaXZJrH0v0uX8oYeR8jOUsnNJ9F6CUUv7u42eOnAk_6TD6kfTkMpAV4AnUgHVin7LmHX6kvrjOAc2gALi5_9IXgPbEP7kVfhgGtg1_9dzX9-mxeBYRTEAJO4-4nzx00w33VpxkQz8JHI9qmT9a6QSh6RfyeVQhnUwNQNCSm4O6TNTLd73-bRfClROFvyRr3-GAYxs5"
              alt="Jakarta Isometric Map"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Map UI Indicator Overlays */}
            <div className="absolute top-1/4 left-1/3 bg-white p-1 rounded-full shadow-md border border-green-500">
              <span className="material-symbols-outlined text-[14px] text-green-700 font-bold leading-none">storefront</span>
            </div>
            <div className="absolute bottom-1/3 right-1/4 bg-white p-1 rounded-full shadow-md border border-red-500">
              <span className="material-symbols-outlined text-[14px] text-red-600 font-bold leading-none">medical_services</span>
            </div>
            <div className="absolute top-1/2 right-1/2 bg-white p-1 rounded-full shadow-md border border-indigo-500">
              <span className="material-symbols-outlined text-[14px] text-indigo-700 font-bold leading-none">mosque</span>
            </div>
            
            <button className="absolute bottom-2.5 right-2.5 bg-white text-slate-800 p-1.5 rounded-full shadow-md flex items-center justify-center active:scale-90">
              <span className="material-symbols-outlined text-xs leading-none">my_location</span>
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
