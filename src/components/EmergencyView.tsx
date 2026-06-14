/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ActiveSOS } from '../types';

interface EmergencyViewProps {
  onTriggerSOS: (type: 'Medis' | 'Keamanan' | 'Kebakaran' | 'Lapor Warga') => void;
  activeSOS: ActiveSOS;
  onClearSOS: () => void;
}

export default function EmergencyView({ onTriggerSOS, activeSOS, onClearSOS }: EmergencyViewProps) {
  const [selectedContact, setSelectedContact] = useState<{ name: string; phone: string; type: 'call' | 'chat' } | null>(null);
  const [sendingType, setSendingType] = useState<string | null>(null);

  const handleSOSClick = (type: 'Medis' | 'Keamanan' | 'Kebakaran' | 'Lapor Warga') => {
    setSendingType(type);
    setTimeout(() => {
      onTriggerSOS(type);
      setSendingType(null);
    }, 1200);
  };

  const contacts = [
    { name: 'Istri (Siti)', phone: '+62 812-3456-7890', initial: 'I', bgColor: 'bg-indigo-100 text-indigo-700' },
    { name: 'Pak RT (Bambang)', phone: '+62 811-9876-5432', initial: 'P', bgColor: 'bg-amber-100 text-amber-700' }
  ];

  return (
    <div className="flex-grow flex flex-col overflow-y-auto pb-28 text-slate-800">
      
      {/* Header */}
      <div className="bg-white px-4 pb-3 shadow-sm border-b border-gray-100 sticky top-0 z-30">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-red-600 text-[26px]">emergency</span>
            <h1 className="text-base font-bold text-slate-900 leading-tight">Bantuan Cepat</h1>
          </div>
          <span className="material-symbols-outlined text-red-600 ring-2 ring-red-100 animate-pulse-slow p-1.5 rounded-full">
            notifications_active
          </span>
        </div>
      </div>

      <div className="px-4 space-y-4 mt-3">
        
        {/* Status Indicator Banner */}
        {activeSOS.active ? (
          <div className="p-4 bg-red-650 text-white rounded-2xl flex items-start gap-3 border-2 border-red-500 shadow-lg animate-pulse-slow bg-red-700">
            <div className="p-2 bg-white text-red-600 rounded-full shrink-0 flex items-center justify-center">
              <span className="material-symbols-outlined text-lg font-bold">notifications_active</span>
            </div>
            <div className="flex-1">
              <h2 className="font-extrabold text-sm select-none">🚨 SOS Darurat Aktif!</h2>
              <p className="text-[10px] text-red-100 leading-tight mt-1">
                Kategori: **{activeSOS.type}** telah terkirim ke aparat sekitar dan pos warga pada **{activeSOS.timestamp || 'Barusan saja'}**.
              </p>
              <button
                onClick={onClearSOS}
                className="mt-3.5 bg-white text-red-700 hover:bg-red-50 p-2 py-1 px-4 text-[10px] font-bold rounded-lg shadow-sm active:scale-95 transition-transform"
              >
                Batalkan Sinyal SOS
              </button>
            </div>
          </div>
        ) : (
          <div className="p-3 bg-red-50 text-red-900 rounded-xl flex items-start gap-3 border border-red-100 shadow-xs">
            <div className="p-2 bg-red-600 text-white rounded-full shrink-0 flex items-center justify-center">
              <span className="material-symbols-outlined text-sm font-semibold">emergency</span>
            </div>
            <div>
              <h2 className="font-bold text-xs select-none">Butuh Bantuan Segera?</h2>
              <p className="text-[10px] text-red-700 leading-tight mt-0.5 select-none">
                Pilih kategori di bawah untuk menghubungi warga RW terdekat dan pihak berwenang seketika.
              </p>
            </div>
          </div>
        )}

        {/* Categories Bento Grid */}
        <div className="grid grid-cols-2 gap-3.5">
          {[
            { type: 'Medis', label: 'Medis', desc: 'Ambulans/RS', icon: 'medical_services', color: 'border-red-100 hover:border-red-500 text-red-600 bg-red-50/20' },
            { type: 'Keamanan', label: 'Keamanan', desc: 'Polisi/Satpam', icon: 'local_police', color: 'border-blue-100 hover:border-blue-500 text-blue-600 bg-blue-50/20' },
            { type: 'Kebakaran', label: 'Kebakaran', desc: 'Pemadam Damkar', icon: 'fire_truck', color: 'border-amber-100 hover:border-amber-500 text-amber-600 bg-amber-50/20' },
            { type: 'Lapor Warga', label: 'Lapor Warga', desc: 'Ketua RT/RW', icon: 'groups', color: 'border-green-100 hover:border-green-500 text-green-700 bg-green-50/20' },
          ].map((item) => (
            <button
              key={item.label}
              disabled={activeSOS.active || !!sendingType}
              onClick={() => handleSOSClick(item.type as any)}
              className={`flex flex-col items-center justify-center p-4 border-2 rounded-2xl shadow-xs transition-all active:scale-95 duration-200 select-none ${
                item.color
              } ${(activeSOS.active || !!sendingType) ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {sendingType === item.type ? (
                <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-2">
                  <span className="material-symbols-outlined text-[32px] animate-spin text-slate-500">progress_activity</span>
                </div>
              ) : (
                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-2 ${
                  item.type === 'Medis' ? 'bg-red-500/10' : item.type === 'Keamanan' ? 'bg-blue-500/10' : item.type === 'Kebakaran' ? 'bg-amber-500/10' : 'bg-green-500/10'
                }`}>
                  <span className="material-symbols-outlined text-[30px]" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                </div>
              )}
              <span className="font-bold text-xs leading-none">{item.label}</span>
              <span className="text-[9px] text-slate-400 mt-1">{item.desc}</span>
            </button>
          ))}
        </div>

        {/* Map / Location verification bento */}
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 shadow-xs relative overflow-hidden">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-xs text-slate-800 flex items-center gap-1 select-none">
              <span className="material-symbols-outlined text-green-700 text-sm">location_on</span>
              Lokasi Anda Sekarang
            </h3>
            <span className="text-[9px] bg-green-100 text-green-800 font-semibold px-2 py-0.5 rounded">Akurasi: 5m</span>
          </div>

          {/* Map Image container */}
          <div className="relative h-28 w-full rounded-lg overflow-hidden bg-slate-200">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsXKEhIWqjzzhoxQB0GshwcszbkEmvsKFmRilZomwlJeRVOnlmxznVwXYiUTKF-u5wsQBZ3wf50wsgikZ73wshZkf-BPdhz2ZZrvcSHXQyC63EU8OciOtHy3KHbbwi9gTS_eq4hMomrV9xakEx8w9xhg0F_nciTeslNsvEQWmt1jCG-Mmjv7WdRb8X-yTdOlL230kHJXTt_YCVZ8GbH9HBTWNBFRvXh3jXk0daEPyKeMjNcx8G2Gk9QqAD87u2d-3skAAmdk8FVqUC"
              alt="Suburb neighborhood map"
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            {/* Overlay badge with location */}
            <div className="absolute inset-0 bg-black/15 flex items-center justify-center p-2 text-center text-xs">
              <div className="bg-white/95 px-3 py-1 rounded-full shadow-lg flex items-center gap-1 border border-slate-100">
                <span className="text-slate-800 font-bold text-[10px]">Jl. Melati No. 12, RT 04/05</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => handleSOSClick('Lapor Warga')}
            disabled={activeSOS.active || !!sendingType}
            className={`mt-3 w-full bg-green-700 hover:bg-green-800 text-white py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all shadow-xs ${
              activeSOS.active ? 'bg-slate-500 hover:bg-slate-500 cursor-not-allowed' : ''
            }`}
          >
            <span className="material-symbols-outlined text-sm font-semibold">share_location</span>
            {activeSOS.active ? 'Sinyal Lokasi Sudah Aktif' : 'Kirim Lokasi Terkini'}
          </button>
        </div>

        {/* Contacts section */}
        <div>
          <div className="flex justify-between items-center mb-2.5 select-none">
            <h3 className="font-bold text-xs text-slate-800">Kontak Darurat Keluarga</h3>
            <button className="text-green-700 font-bold text-xs hover:underline">Edit</button>
          </div>

          <div className="space-y-2">
            {contacts.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between p-2.5 bg-white border border-slate-100 rounded-xl hover:shadow-xs transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-full ${c.bgColor} flex items-center justify-center font-bold text-sm shrink-0`}>
                    {c.initial}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs text-slate-800 leading-snug">{c.name}</p>
                    <p className="text-[10px] text-slate-400 leading-none mt-0.5">{c.phone}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedContact({ name: c.name, phone: c.phone, type: 'call' })}
                    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-800 transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm font-semibold">call</span>
                  </button>
                  <button
                    onClick={() => setSelectedContact({ name: c.name, phone: c.phone, type: 'chat' })}
                    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-800 transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm font-semibold">chat</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Simulated Call Modal Dialog */}
      {selectedContact && (
        <div className="absolute inset-0 bg-slate-950/90 z-200 flex flex-col items-center justify-between p-8 text-center text-white animate-fade-in">
          
          <div className="flex flex-col items-center gap-1.5 mt-16">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest select-none">
              Menghubungi NusaHub {selectedContact.type === 'call' ? 'Voice' : 'Chat'}
            </span>
            <h2 className="text-xl font-bold mt-2">{selectedContact.name}</h2>
            <p className="text-xs text-slate-500 font-semibold">{selectedContact.phone}</p>
            
            <div className="mt-6 flex items-center gap-2 text-green-500 bg-green-550/10 px-3 py-1 rounded-full text-[10px] font-bold border border-green-500/20 select-none animate-pulse-slow">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              Panggilan Aman RT
            </div>
          </div>

          <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-slate-700/50 overflow-hidden shadow-2xl relative">
            <div className="absolute inset-0 bg-green-500/10 animate-ping rounded-full pointer-events-none"></div>
            <div className="w-full h-full bg-gradient-to-tr from-slate-900 to-slate-800 flex items-center justify-center text-3xl font-extrabold text-[#7ffc97]">
              {selectedContact.name.substring(0, 1)}
            </div>
          </div>

          <button
            onClick={() => setSelectedContact(null)}
            className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-lg active:scale-90 transition-transform mb-12"
          >
            <span className="material-symbols-outlined text-2xl font-bold">call_end</span>
          </button>
        </div>
      )}

    </div>
  );
}
