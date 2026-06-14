/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { UserRole } from '../types';

interface MobileFrameProps {
  children: React.ReactNode;
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  resetAllData: () => void;
}

export default function MobileFrame({ children, activeRole, setActiveRole, resetAllData }: MobileFrameProps) {
  const [time, setTime] = useState('');
  const [battery, setBattery] = useState(100);

  useEffect(() => {
    // Clock tick
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Simulated slow battery drain
    const battInterval = setInterval(() => {
      setBattery((b) => (b > 10 ? b - 1 : 100));
    }, 45000);
    return () => clearInterval(battInterval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 md:bg-radial-gradient md:from-slate-800 md:to-gray-950 flex flex-col md:flex-row items-center justify-center p-0 md:p-6 gap-8 overflow-x-hidden font-sans select-none">
      
      {/* Simulation Info & Control Panel on Desktop */}
      <div className="hidden lg:flex flex-col max-w-sm bg-slate-900/80 backdrop-blur border border-slate-700/50 p-6 rounded-2xl shadow-xl text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 font-bold border border-green-500/30 text-lg">
            NH
          </div>
          <div>
            <h2 className="font-bold text-lg leading-tight">NusaHub Super-App</h2>
            <p className="text-xs text-slate-400">Wahana Warga & UMKM Indonesia</p>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-slate-300 mb-5">
          Selamat datang di prototype super-app **NusaHub**. Aplikasi ini menyatukan semua layanan warga (Bantuan SOS, Kerja Bakti, Pendidikan, Jasa Service AC) dan koperatif UMKM lokal.
        </p>

        <div className="space-y-4 border-t border-slate-800 pt-4">
          <div>
            <span className="text-xs text-slate-400 block mb-1">Simulasi Peran login saat ini:</span>
            <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
              {(['Warga', 'UMKM', 'Penyedia Jasa'] as UserRole[]).map((role) => (
                <button
                  key={role}
                  onClick={() => setActiveRole(role)}
                  className={`text-[10px] py-1.5 rounded-lg font-medium transition-all ${
                    activeRole === role
                      ? 'bg-green-600 text-white shadow-md'
                      : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs text-slate-400 space-y-2 bg-slate-950/50 p-4 rounded-xl border border-slate-800/40">
            <h4 className="font-semibold text-slate-300 text-xs flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Fitur Berjalan Pintar:
            </h4>
            <ul className="list-disc list-inside space-y-1 pl-1 text-[11px] leading-relaxed">
              <li>Pesan barang UMKM (keranjang live)</li>
              <li>Simulasi alarm SOS darurat real-time</li>
              <li>Booking dokter &amp; Jasa AC terdekat</li>
              <li>Register RT, list agenda lari bersama</li>
              <li>Pelatihan warga beasiswa pendaftaran</li>
            </ul>
          </div>

          <button
            onClick={resetAllData}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-semibold tracking-wide border border-slate-700/60 transition-colors"
          >
            Reset Semua Data Simulasi
          </button>
        </div>

        <div className="mt-6 border-t border-slate-800/60 pt-4 flex justify-between text-[10px] text-slate-500">
          <span>Tempat: Jl. Melati, Jakarta</span>
          <span>Versi 1.4.0 (Vite)</span>
        </div>
      </div>

      {/* Main Phone Chassis Container */}
      <div className="relative w-full max-w-sm md:w-[380px] h-screen md:h-[800px] bg-[#f8f9fa] md:rounded-[48px] md:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] md:border-[12px] md:border-slate-800 overflow-hidden flex flex-col shadow-none border-none">
        
        {/* Phone Top Speaker/Sensor Notch on Desktop */}
        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[34px] bg-slate-800 rounded-b-2xl z-55">
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-1 bg-slate-900 rounded-full"></div>
          <div className="absolute top-1 right-8 w-2 h-2 bg-blue-900/60 rounded-full"></div>
        </div>

        {/* Simulated Status Bar (Shown nicely on mobile layout or custom) */}
        <div className="bg-white/95 md:bg-white text-gray-800 h-10 px-6 pt-2 flex items-center justify-between z-50 text-xs shrink-0 select-none font-medium border-b border-gray-100/30">
          <span className="font-semibold text-slate-900">{time}</span>
          
          {/* Status Bar Icons */}
          <div className="flex items-center gap-1.5 text-[14px]">
            <span className="material-symbols-outlined text-[14px] font-bold">signal_cellular_4_bar</span>
            <span className="material-symbols-outlined text-[14px] font-bold text-green-600">wifi</span>
            <span className="material-symbols-outlined text-[15px] font-bold leading-none rotate-90">battery_full</span>
            <span className="text-[10px] font-semibold text-slate-700">{battery}%</span>
          </div>
        </div>

        {/* Content Portal Screen */}
        <div className="flex-1 w-full overflow-hidden flex flex-col relative">
          {children}
        </div>

        {/* Simulated Bottom Home Indicator Pill on Desktop */}
        <div className="hidden md:block absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 bg-slate-800 rounded-full z-50"></div>
      </div>
    </div>
  );
}
