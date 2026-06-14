/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ServiceProvider } from '../types';

interface ServiceViewProps {
  services: ServiceProvider[];
  onBookService: (service: ServiceProvider) => void;
  onQuickBookService: (service: ServiceProvider) => void;
}

type ServiceCategory = 'Semua' | 'Elektronik' | 'Pertukangan' | 'Kebersihan' | 'Otomotif';

export default function ServiceView({ services, onBookService, onQuickBookService }: ServiceViewProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Semua');
  const [selectedService, setSelectedService] = useState<ServiceProvider | null>(null);
  const [search, setSearch] = useState('');

  // Filter services dynamically
  const filteredServices = services.filter((s) => {
    const matchesCategory = activeCategory === 'Semua' || s.category === activeCategory;
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                          s.title.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories: ServiceCategory[] = ['Semua', 'Elektronik', 'Pertukangan', 'Kebersihan', 'Otomotif'];

  return (
    <div className="flex-grow flex flex-col overflow-y-auto pb-28 text-slate-800">
      
      {/* Header */}
      <div className="bg-white px-4 pb-3 shadow-sm border-b border-gray-100 sticky top-0 z-30">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-green-700 text-[26px]">handyman</span>
            <h1 className="text-base font-bold text-slate-900 leading-tight">Jasa Lokal Sekitar</h1>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <div className="flex items-center h-10 w-full bg-slate-50 border border-green-100 rounded-xl px-3 gap-2 focus-within:border-green-600 focus-within:ring-1 focus-within:ring-green-600 transition-all">
            <span className="material-symbols-outlined text-green-700 text-sm">location_on</span>
            <input
              type="text"
              className="bg-transparent border-none focus:outline-none focus:ring-0 w-full text-xs text-slate-800 placeholder-slate-400"
              placeholder="Cari jasa (Servis AC, Masak, Ledeng)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span className="material-symbols-outlined text-sm text-slate-400">search</span>
          </div>
        </div>
      </div>

      {/* Category Filter Scroll */}
      <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-none shrink-0 bg-white border-b border-slate-100">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-none px-4 py-1.5 rounded-full text-xs font-semibold select-none transition-all ${
              activeCategory === cat
                ? 'bg-green-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="px-4 space-y-4 mt-3">
        
        {/* Banner ad layout */}
        {activeCategory === 'Semua' && !search && (
          <div className="relative h-32 rounded-xl overflow-hidden shadow-xs flex items-center p-4 bg-green-50 border border-green-100">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8TvCn8jrukh_HLsn8p4z4uiAjaCZXmJsrfjzyHJ9ecsdPbQEyAfjG5boVPmHbpjn0Hy1eyZREpNOhKHYG9TYzrbNWRVs-abf0Y9sg5u5dEefIrHZDzDa8iZ22gJeLQr4zwMshRqBshQanM52OocOtaj1ofCsd38RZhdKsJxRWjBLpJneKm4bgfEyaMU6iDDdsLMr_CieOECUOCip1eGI4VWr1IlDoZVlo65GKDyhdR7chxsFlTlHFpnrdvZov4AC3NFKeTMkMkcKd"
              alt="Handyman technician smiling banner"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-green-900 to-transparent"></div>
            <div className="relative z-10 max-w-[65%] text-white">
              <h2 className="font-extrabold text-xs mb-0.5 leading-tight">Layanan Profesional Sekitar</h2>
              <p className="text-[10px] text-green-200 leading-snug">
                Semua penyedia jasa telah diverifikasi RT/RW setempat &amp; bergaransi uang kembali.
              </p>
            </div>
          </div>
        )}

        {/* Service listings list */}
        <div className="space-y-3.5">
          {filteredServices.map((provider) => (
            <div
              key={provider.id}
              onClick={() => setSelectedService(provider)}
              className="bg-white rounded-xl shadow-xs border border-slate-200/50 flex p-3 gap-3 hover:shadow-sm transition-shadow cursor-pointer group"
            >
              <div className="relative w-20 h-20 bg-slate-100 rounded-lg overflow-hidden shrink-0">
                <img
                  src={provider.image}
                  alt={provider.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {provider.verified && (
                  <div className="absolute -top-1 -right-1 bg-amber-600 p-1 rounded-full text-white border border-white flex items-center justify-center">
                    <span className="material-symbols-outlined text-[10px] font-semibold" style={{ fontVariationSettings: "'FILL' 1" }}>
                      verified
                    </span>
                  </div>
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between min-w-0">
                <div>
                  <div className="flex justify-between items-start gap-1">
                    <h3 className="font-bold text-xs text-slate-800 truncate group-hover:text-green-700 transition-colors">
                      {provider.name}
                    </h3>
                    <div className="flex items-center gap-0.5 text-amber-500 shrink-0 select-none">
                      <span className="material-symbols-outlined text-xs leading-none" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="text-[10px] font-bold text-slate-600">{provider.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-green-700 font-semibold text-[10px] mt-0.5">{provider.title}</p>
                  
                  <div className="flex items-center gap-0.5 text-slate-400 text-xs mt-1 select-none">
                    <span className="material-symbols-outlined text-sm leading-none">distance</span>
                    <span className="text-[9px] truncate">{provider.distance} dari Anda</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-50 shrink-0">
                  <span className="font-extrabold text-xs text-green-700 select-none">
                    Rp{provider.price.toLocaleString('id-ID')}
                    <span className="text-[9px] text-slate-400 font-medium lowercase">/{provider.unit}</span>
                  </span>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickBookService(provider);
                    }}
                    className="bg-green-700 hover:bg-green-800 text-white font-bold text-[9px] px-3.5 py-1 rounded-xl shadow-xs active:scale-95 transition-transform"
                  >
                    Pesan
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredServices.length === 0 && (
            <div className="p-8 text-center bg-slate-50 border border-slate-200/50 rounded-xl">
              <span className="material-symbols-outlined text-slate-400 text-3xl mb-1.5">handyman</span>
              <p className="text-slate-500 text-xs font-semibold">Jasa tidak ditemukan.</p>
            </div>
          )}
        </div>

      </div>

      {/* Screen 9 / Provider Detail Sheet */}
      {selectedService && (
        <div className="fixed inset-0 z-100 flex items-end justify-center bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-sm bg-white rounded-t-[28px] overflow-hidden shadow-2xl flex flex-col max-h-[88vh] animate-slide-up border-t border-slate-200">
            {/* Modal Navigation Header */}
            <div className="flex justify-between items-center px-4 py-3 bg-white border-b border-slate-100 shrink-0">
              <button
                onClick={() => setSelectedService(null)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600"
              >
                <span className="material-symbols-outlined text-green-700">arrow_back</span>
              </button>
              <h2 className="font-bold text-xs text-green-700">Detail Layanan</h2>
              <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500">
                <span className="material-symbols-outlined">share</span>
              </button>
            </div>

            {/* Modal Content Scroll */}
            <div className="p-4 overflow-y-auto flex flex-col gap-4">
              
              {/* Photo & Verified header */}
              <div className="bg-green-50/30 p-4 rounded-xl border border-green-150/40 text-center flex flex-col items-center">
                <div className="relative mb-3">
                  <div className="w-20 h-24 rounded-2xl overflow-hidden border-2 border-white shadow-md bg-slate-100">
                    <img
                      src={selectedService.image}
                      alt={selectedService.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {selectedService.verified && (
                    <div className="absolute bottom-1 right-1 bg-green-500 text-white w-6 h-6 rounded-full border-2 border-white flex items-center justify-center shadow">
                      <span className="material-symbols-outlined text-xs leading-none font-bold">check</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <h3 className="font-extrabold text-sm text-slate-900">{selectedService.name} - {selectedService.title}</h3>
                  <span className="material-symbols-outlined text-[15px] font-bold text-blue-600" style={{ fontVariationSettings: "'FILL' 1" }}>
                    verified
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">Spesialis Bidang {selectedService.category}</p>

                {/* Stats Bento Grid inside Provider */}
                <div className="grid grid-cols-3 gap-2 w-full mt-4">
                  <div className="bg-white py-2 rounded-xl border border-slate-100 text-center shadow-xs">
                    <div className="flex items-center justify-center gap-0.5 text-amber-500 text-xs mb-0.5 font-bold">
                      <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span>{selectedService.rating}</span>
                    </div>
                    <span className="text-[9px] text-slate-400 font-semibold">{selectedService.reviewsCount}+ Ulasan</span>
                  </div>
                  
                  <div className="bg-white py-2 rounded-xl border border-slate-100 text-center shadow-xs">
                    <div className="flex items-center justify-center gap-0.5 text-indigo-700 text-xs mb-0.5 font-bold">
                      <span className="material-symbols-outlined text-xs">distance</span>
                      <span>{selectedService.distance}</span>
                    </div>
                    <span className="text-[9px] text-slate-400 font-semibold">Jarak</span>
                  </div>

                  <div className="bg-white py-2 rounded-xl border border-slate-100 text-center shadow-xs">
                    <div className="flex items-center justify-center gap-0.5 text-green-700 text-xs mb-0.5 font-bold">
                      <span className="material-symbols-outlined text-xs">check_circle</span>
                      <span>100+</span>
                    </div>
                    <span className="text-[9px] text-slate-400 font-semibold">Selesai</span>
                  </div>
                </div>
              </div>

              {/* operational rows */}
              <div className="space-y-2">
                {[
                  { label: 'Lokasi Operasi', value: selectedService.location || 'Jakarta Selatan', icon: 'location_on' },
                  { label: 'Jam Operasional', value: selectedService.hours || '08:00 - 17:00 WIB', icon: 'schedule' },
                  { label: 'Pengalaman Praktis', value: selectedService.experience || '8+ Tahun', icon: 'workspace_premium' }
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl shadow-xs">
                    <span className="material-symbols-outlined text-slate-400 text-lg leading-none">{row.icon}</span>
                    <div className="min-w-0">
                      <p className="text-[9px] text-slate-400 font-semibold leading-none">{row.label}</p>
                      <p className="text-xs font-bold text-slate-800 mt-1 select-all">{row.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bio description */}
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <h4 className="font-bold text-xs text-slate-800 mb-1 leading-none">Tentang Layanan</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed mt-1">
                  {selectedService.description || `${selectedService.name} adalah praktisi lokal di DKI Jakarta dengan rekor kepuasan sangat tinggi. Layanan tulus, ramah, dan disukai semua tetangga.`}
                </p>
              </div>

              {/* Map Preview */}
              <div className="relative h-28 w-full rounded-xl overflow-hidden shadow-xs border border-slate-200">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7E8qNO9TBdNfu6Nd1F7oRBaYJIB462BVr_Y841TbQbOvn4GPsUQXMdezaqosb7XgCoJWCiHOC-qMpJY1gvyvsMDRoqjD6qcrvh2ricL8wL78iL9SnXShdNvcGOMWzHfewBw6cUIJv0R2LDoSo0OxKRLpY1WOi41dpiCUxjPmMvAqXWQuVOYRWbevIqbRGDv0mxZn18f__T4loqNbtMC5YgD1ZnLQaTeHJ5F1IMbgAWz8fNH__mosm7hZxQFWgBJcpIuGO9AqO75mb"
                  alt="Jakarta Selatan map location"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10 flex items-center justify-center pointer-events-none">
                  <div className="bg-white/95 px-3 py-1.5 rounded-full shadow-md flex items-center gap-1 border border-slate-100">
                    <span className="material-symbols-outlined text-green-700 text-sm font-bold">map</span>
                    <span className="text-[10px] text-green-700 font-bold">Buka Lokasi Google Maps</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Bottom action price footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-semibold leading-none">Paket Tarif</span>
                <span className="font-extrabold text-sm text-green-700 mt-1 select-none">
                  Rp{selectedService.price.toLocaleString('id-ID')}
                  <span className="text-[10px] text-slate-400 font-medium">/{selectedService.unit}</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button className="bg-white border border-slate-200 h-10 w-10 flex items-center justify-center rounded-xl hover:bg-slate-50 text-slate-500 hover:text-slate-800 transition-colors">
                  <span className="material-symbols-outlined text-sm font-semibold p-1" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                </button>
                <button
                  onClick={() => {
                    onBookService(selectedService);
                    setSelectedService(null);
                  }}
                  className="bg-green-700 hover:bg-green-800 text-white font-bold text-xs h-10 px-5 rounded-xl shadow-md active:scale-95 transition-transform"
                >
                  Booking Sekarang
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
