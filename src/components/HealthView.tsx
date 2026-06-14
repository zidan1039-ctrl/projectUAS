/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Doctor, Clinic } from '../types';

interface HealthViewProps {
  doctors: Doctor[];
  clinics: Clinic[];
  onBookDoctor: (doctor: Doctor, dateSlot: string) => void;
  onCallAmbulance: () => void;
  onNavigate: (view: string) => void;
}

export default function HealthView({ doctors, clinics, onBookDoctor, onCallAmbulance, onNavigate }: HealthViewProps) {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [bookingDate, setBookingDate] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor) return;
    if (!bookingDate) {
      setErrorMsg('Tentukan tanggal konsultasi!');
      return;
    }

    onBookDoctor(selectedDoctor, bookingDate);
    setSelectedDoctor(null);
    setBookingDate('');
    setErrorMsg('');
  };

  const handleAmbulanceClick = () => {
    onCallAmbulance();
  };

  return (
    <div className="flex-grow flex flex-col overflow-y-auto pb-28 text-slate-800">
      
      {/* Header */}
      <div className="bg-white px-4 pb-3 shadow-sm border-b border-gray-100 sticky top-0 z-30">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-green-700 text-[26px]">medical_services</span>
            <h1 className="text-base font-bold text-slate-900 leading-tight">Layanan Kesehatan</h1>
          </div>
        </div>
        
        {/* Search */}
        <div className="relative">
          <div className="flex items-center h-10 w-full bg-slate-50 border border-green-100 rounded-xl px-3 gap-2 focus-within:border-green-600 focus-within:ring-1 focus-within:ring-green-600 transition-all">
            <span className="material-symbols-outlined text-green-700 text-sm">location_on</span>
            <input
              type="text"
              className="bg-transparent border-none focus:outline-none focus:ring-0 w-full text-xs text-slate-800 placeholder-slate-400"
              placeholder="Cari klinik, rumah sakit, atau apotek..."
            />
            <span className="material-symbols-outlined text-sm text-slate-400">search</span>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-5 mt-4">
        
        {/* Quick Emergency Access */}
        <div className="grid grid-cols-2 gap-3.5 select-none">
          <div
            onClick={handleAmbulanceClick}
            className="bg-red-50 hover:bg-red-100 text-red-700 p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 shadow-xs border border-red-100 active:scale-95 transition-transform cursor-pointer"
          >
            <div className="p-2 bg-red-650 text-white rounded-xl bg-red-600 w-11 h-11 flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>ambulance</span>
            </div>
            <span className="font-bold text-xs mt-1">Ambulans Desa</span>
            <span className="text-[9px] text-red-500 font-medium">Siaga SOS 24 Jam</span>
          </div>

          <div
            onClick={() => onNavigate('bantuan_cepat')}
            className="bg-blue-50 hover:bg-blue-100 text-blue-800 p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 shadow-xs border border-blue-150 active:scale-95 transition-transform cursor-pointer"
          >
            <div className="p-2 bg-blue-600 text-white rounded-xl w-11 h-11 flex items-center justify-center">
              <span className="material-symbols-outlined text-[23px]" style={{ fontVariationSettings: "'FILL' 1" }}>emergency_home</span>
            </div>
            <span className="font-bold text-xs mt-1">UGD Terdekat</span>
            <span className="text-[9px] text-blue-500 font-medium">Rute Navigasi Cepat</span>
          </div>
        </div>

        {/* Dokter Komunitas */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-bold text-xs text-slate-800">Dokter Komunitas</h2>
            <button className="text-green-700 font-bold text-xs hover:underline">Lihat Semua</button>
          </div>
          
          <div className="space-y-3">
            {doctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white border border-slate-150 p-3.5 rounded-2xl flex items-center gap-3.5 shadow-xs hover:shadow-sm"
              >
                <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border border-green-200">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <h3 className="font-bold text-xs text-slate-800 truncate">{doc.name}</h3>
                    <span className="bg-amber-100 text-amber-800 text-[8px] px-1.5 py-0.5 rounded font-bold uppercase shrink-0">
                      VERIFIED
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-0.5">{doc.specialty} • {doc.location}</p>
                  
                  <div className="flex items-center gap-1 mt-2 text-green-700 select-none">
                    <span className="material-symbols-outlined text-xs font-semibold">schedule</span>
                    <span className="text-[9.5px] font-bold">Konsultasi: {doc.availability}</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedDoctor(doc)}
                  className="bg-green-700 hover:bg-green-800 text-white font-bold text-[10px] px-4 py-1.5 rounded-full shadow-xs active:scale-95 transition-transform"
                >
                  Pesan
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Klinik Terdekat */}
        <section className="pb-6">
          <h2 className="font-bold text-xs text-slate-800 mb-3 select-none">Klinik &amp; Puskesmas Terdekat</h2>
          
          <div className="space-y-4">
            {clinics.map((item) => (
              <div
                key={item.id}
                className="group bg-white border border-slate-150 rounded-2xl overflow-hidden shadow-xs hover:shadow-sm"
              >
                <div className="relative h-28 overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform group-hover:scale-102"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute top-2 right-2 bg-white/95 px-2 py-0.5 rounded-xl flex items-center gap-0.5 shadow-sm text-xs text-amber-500 font-bold">
                    <span className="material-symbols-outlined text-[12px] font-semibold" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span>{item.rating}</span>
                  </div>
                </div>

                <div className="p-3.5 space-y-2">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-bold text-xs text-slate-800">{item.name}</h3>
                    <p className="text-[10px] text-slate-500">{item.address} • {item.distance}</p>
                  </div>

                  <div className="flex items-center gap-4 pt-2 border-t border-slate-100/60 text-[10px] text-green-700 font-semibold select-none">
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm font-semibold">medical_services</span>
                      <span>Mitra BPJS Aktif</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm font-semibold">local_pharmacy</span>
                      <span>Apotek 24 Jam</span>
                    </div>
                  </div>

                  <button
                    onClick={() => alert(`Simulasi pembuatan janji di ${item.name} terkirim!`)}
                    className="w-full bg-green-50 hover:bg-green-100 text-green-700 hover:text-green-800 py-2 rounded-xl text-xs font-bold active:scale-[0.98] transition-transform"
                  >
                    Buat Janji Kunjungan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* Appointment Booking Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-100 flex items-end justify-center bg-black/60 backdrop-blur-xs animate-fade-in">
          <form
            onSubmit={handleBookingSubmit}
            className="w-full max-w-sm bg-white rounded-t-[28px] overflow-hidden shadow-2xl flex flex-col max-h-[85vh] animate-slide-up border-t border-slate-200"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-4 py-3 bg-white border-b border-slate-100 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <span className="material-symbols-outlined text-sm font-bold p-1">close</span>
              </button>
              <h2 className="font-bold text-xs text-green-700">Janji Temu Dokter</h2>
              <div className="w-5"></div>
            </div>

            {/* Content Form body */}
            <div className="p-5 overflow-y-auto flex flex-col gap-4 font-sans text-xs">
              
              <div className="flex items-center gap-3 bg-green-50/40 p-3 rounded-2xl border border-green-100/30">
                <img
                  src={selectedDoctor.image}
                  alt={selectedDoctor.name}
                  className="w-12 h-12 rounded-full object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="font-bold text-xs text-slate-800 leading-snug">{selectedDoctor.name}</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">{selectedDoctor.specialty} • {selectedDoctor.location}</p>
                </div>
              </div>

              {errorMsg && (
                <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 font-semibold rounded-lg text-[10px]">
                  {errorMsg}
                </div>
              )}

              <div className="flex flex-col gap-1">
                <label className="text-slate-500 font-semibold text-xs mb-1">Tanggal Konsultasi</label>
                <input
                  type="date"
                  className="h-10 px-3 cursor-text text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-green-600 focus:border-green-600"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  min="2026-06-14"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-slate-500 font-semibold text-xs mb-1">Jam Konsultasi</label>
                <div className="p-3 bg-slate-50 text-slate-600 border border-slate-150 rounded-xl font-bold select-none text-[11px] leading-none">
                  {selectedDoctor.availability}
                </div>
              </div>

              <div className="flex items-center gap-1.5 p-3 rounded-xl border border-blue-105 bg-blue-50/50 text-blue-700 text-[10px] leading-relaxed">
                <span className="material-symbols-outlined text-sm font-semibold select-none mt-0.5">info</span>
                <p className="font-semibold">Layanan dokter RT/RW disubsidi penuh oleh Swadaya Komunitas NusaHub (Tanpa pungutan tambahan).</p>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                className="bg-white border border-slate-200 text-slate-500 font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="submit"
                className="bg-green-700 hover:bg-green-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-md active:scale-95 transition-transform"
              >
                Konfirmasi Pendaftaran
              </button>
            </div>

          </form>
        </div>
      )}

    </div>
  );
}
