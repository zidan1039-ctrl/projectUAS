/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { UserRole, Transaction, CitizenEvent, CommunityClub } from '../types';

interface ProfileViewProps {
  userName: string;
  userAvatar: string;
  userLocation: string;
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  transactions: Transaction[];
  events: CitizenEvent[];
  communities: CommunityClub[];
  onLogout: () => void;
}

export default function ProfileView({
  userName,
  userAvatar,
  userLocation,
  activeRole,
  setActiveRole,
  transactions,
  events,
  communities,
  onLogout,
}: ProfileViewProps) {
  
  const joinedEventsCount = events.filter((e) => e.registered).length;
  const joinedCommunitiesCount = communities.filter((c) => c.joined).length;

  return (
    <div className="flex-grow flex flex-col overflow-y-auto pb-28 text-slate-800 font-sans">
      
      {/* Header */}
      <div className="bg-white px-4 pb-3 shadow-sm border-b border-gray-100 sticky top-0 z-30">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-green-700 text-[26px]">account_circle</span>
            <h1 className="text-base font-bold text-slate-900 leading-tight">Profil Warga</h1>
          </div>
          <button className="text-slate-500 hover:text-slate-800">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </div>

      <div className="px-4 space-y-5 mt-4">
        
        {/* User Card ID */}
        <div className="bg-gradient-to-br from-green-850 to-green-700 bg-green-800 text-white rounded-2xl p-4.5 shadow-md relative overflow-hidden">
          {/* Card Accent circles */}
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/5 rounded-full pointer-events-none"></div>
          <div className="absolute -left-10 -bottom-10 w-36 h-36 bg-white/5 rounded-full pointer-events-none"></div>

          <div className="relative z-10 flex items-center gap-4">
            <div className="w-16 h-16 rounded-full border-2 border-white/60 overflow-hidden shadow-sm shrink-0 bg-slate-100">
              <img
                src={userAvatar}
                alt="Profile Avatar"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <h2 className="font-extrabold text-sm truncate text-white">{userName}</h2>
                <span className="material-symbols-outlined text-[15px] text-[#7ffc97]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  verified_user
                </span>
              </div>
              <p className="text-[10px] text-green-105 leading-relaxed mt-0.5 truncate text-green-100 font-medium">{userLocation}</p>
              
              <div className="inline-flex items-center gap-1 bg-white/20 backdrop-blur px-2.5 py-0.5 rounded-full text-[9px] font-bold mt-2 border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                NIK Terverifikasi
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Sim Role Switcher */}
        <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2 select-none">
            Simulasi Peran login saat ini:
          </span>
          
          <div className="grid grid-cols-3 gap-1.5 bg-slate-200/50 p-1 rounded-xl">
            {(['Warga', 'UMKM', 'Penyedia Jasa'] as UserRole[]).map((role) => (
              <button
                key={role}
                onClick={() => setActiveRole(role)}
                className={`text-[10px] py-2 rounded-lg font-bold transition-all ${
                  activeRole === role
                    ? 'bg-green-700 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-white/40'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* Statistical Grid Counter (Bento Metres) */}
        <div className="grid grid-cols-3 gap-2.5 select-none">
          <div className="bg-white border border-slate-150 p-3 rounded-2xl text-center shadow-xs">
            <span className="material-symbols-outlined text-[#40916c] text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              shopping_bag
            </span>
            <p className="text-sm font-extrabold text-slate-800 leading-tight mt-1">{transactions.length}</p>
            <p className="text-[8.5px] text-slate-400 font-semibold tracking-wide leading-none mt-0.5">Transaksi</p>
          </div>

          <div className="bg-white border border-slate-150 p-3 rounded-2xl text-center shadow-xs">
            <span className="material-symbols-outlined text-indigo-650 text-[22px] text-indigo-600" style={{ fontVariationSettings: "'FILL' 1" }}>
              event_available
            </span>
            <p className="text-sm font-extrabold text-slate-800 leading-tight mt-1">{joinedEventsCount}</p>
            <p className="text-[8.5px] text-slate-400 font-semibold tracking-wide leading-none mt-0.5">Agenda RT</p>
          </div>

          <div className="bg-white border border-slate-150 p-3 rounded-2xl text-center shadow-xs">
            <span className="material-symbols-outlined text-amber-600 text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              diversity_3
            </span>
            <p className="text-sm font-extrabold text-slate-800 leading-tight mt-1">{joinedCommunitiesCount}</p>
            <p className="text-[8.5px] text-slate-400 font-semibold tracking-wide leading-none mt-0.5">Komunitas</p>
          </div>
        </div>

        {/* Live Transaction Ledger history logs */}
        <section className="pb-6">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-xs text-slate-800 leading-none">Riwayat Transaksi &amp; Booking</h3>
            <span className="text-[10px] text-slate-400 font-semibold">{transactions.length} Entri</span>
          </div>

          <div className="space-y-3">
            {transactions.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 border border-dashed border-slate-200 rounded-xl flex flex-col items-center">
                <span className="material-symbols-outlined text-slate-350 text-2xl mb-1.5">receipt</span>
                <p className="text-slate-400 text-xs font-semibold leading-relaxed">Belum ada riwayat transaksi.</p>
                <p className="text-[10px] text-slate-400 leading-normal max-w-[80%] mt-0.5 text-center">Beli barang UMKM atau pesan jasa lokal di beranda untuk memulai!</p>
              </div>
            ) : (
              [...transactions].reverse().map((t) => (
                <div
                  key={t.id}
                  className="bg-white border border-slate-150 p-3.5 rounded-2xl flex items-start gap-3 shadow-xs hover:bg-slate-50/20"
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-lg leading-none shrink-0 ${
                    t.type === 'Beli UMKM' 
                      ? 'bg-green-50 text-green-700' 
                      : t.type === 'Booking Jasa' || t.type === 'Booking Dokter'
                        ? 'bg-indigo-50 text-indigo-700' 
                        : 'bg-amber-50 text-amber-700'
                  }`}>
                    <span className="material-symbols-outlined text-sm font-semibold">
                      {t.type === 'Beli UMKM' ? 'storefront' : t.type === 'Booking Jasa' || t.type === 'Booking Dokter' ? 'handyman' : 'school'}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-1">
                      <p className="font-bold text-xs text-slate-800 truncate leading-snug">{t.itemName}</p>
                      <span className="text-[8.5px] font-extrabold px-2 py-0.5 rounded-full select-none bg-[#DCFCE7] text-green-800">
                        {t.status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center mt-2 pt-1 border-t border-slate-50 shrink-0 select-none">
                      <div className="text-[8.5px] text-slate-400 font-semibold">
                        {t.date} • {t.type}
                      </div>
                      <span className="font-extrabold text-xs text-green-700">
                        Rp{t.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Logout Action */}
        <div className="pt-2 pb-6">
          <button
            onClick={onLogout}
            className="w-full py-3 bg-red-50 hover:bg-red-100 border border-red-200 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all text-red-650"
          >
            <span className="material-symbols-outlined text-sm font-semibold">logout</span>
            Keluar Akun (Logout)
          </button>
        </div>

      </div>
    </div>
  );
}
