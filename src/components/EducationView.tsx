/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { EducationCourse } from '../types';

interface EducationViewProps {
  courses: EducationCourse[];
  onApplyCourse: (course: EducationCourse) => void;
}

export default function EducationView({ courses, onApplyCourse }: EducationViewProps) {
  const [selectedCourse, setSelectedCourse] = useState<EducationCourse | null>(null);
  const [beasiswaSent, setBeasiswaSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', courseTitle: '', docUrl: '' });
  const [errorMsg, setErrorMsg] = useState('');

  const handleBeasiswaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.courseTitle.trim() || !formData.docUrl.trim()) {
      setErrorMsg('Semua kolom formulir beasiswa wajib diisi!');
      return;
    }

    setBeasiswaSent(true);
    setFormData({ name: '', courseTitle: '', docUrl: '' });
    setErrorMsg('');
    setTimeout(() => {
      setBeasiswaSent(false);
    }, 4500);
  };

  return (
    <div className="flex-grow flex flex-col overflow-y-auto pb-28 text-slate-800">
      
      {/* Header */}
      <div className="bg-white px-4 pb-3 shadow-sm border-b border-gray-100 sticky top-0 z-30 font-sans">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-green-700 text-[26px]">school</span>
            <h1 className="text-base font-bold text-slate-900 leading-tight">Pendidikan &amp; Kursus</h1>
          </div>
        </div>
        
        {/* Sub Header tabs/Search */}
        <div className="relative">
          <div className="flex items-center h-10 w-full bg-slate-50 border border-green-100 rounded-xl px-3 gap-2 focus-within:border-green-600 focus-within:ring-1 focus-within:ring-green-600 transition-all">
            <span className="material-symbols-outlined text-green-700 text-sm">location_on</span>
            <input
              type="text"
              className="bg-transparent border-none focus:outline-none focus:ring-0 w-full text-xs text-slate-800 placeholder-slate-400"
              placeholder="Cari beasiswa, bimbel, kursus UMKM..."
            />
            <span className="material-symbols-outlined text-sm text-slate-400">search</span>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-5 mt-4 font-sans">
        
        {/* Hero Scholarship Ad Banner */}
        <div className="relative rounded-2xl overflow-hidden text-white p-4.5 bg-gradient-to-tr from-[#1b4332] via-[#2d6a4f] to-[#40916c] flex items-center shadow-xs">
          <div className="relative z-10 max-w-[65%]">
            <span className="bg-amber-600/95 text-white text-[9px] font-bold px-2 py-0.5 rounded-full w-fit mb-1.5 leading-none shadow">
              Beasiswa Penuh
            </span>
            <h2 className="font-extrabold text-xs mb-1 leading-tight text-white select-none">Beasiswa Vokasi NusaHub</h2>
            <p className="text-[10px] text-green-100 leading-relaxed select-none">
              Dapatkan free voucher kursus programming, digital marketing, &amp; kerajinan untuk 100 warga RT setiap hari.
            </p>
          </div>
          
          <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-[90px] text-white opacity-10 rotate-12 pointer-events-none">
            reward
          </span>
        </div>

        {/* Recommended Course Horizontal scrolling */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-xs text-slate-800">Kursus Populer</h3>
            <span className="text-[10px] text-slate-400 font-semibold">{courses.length} Kursus Aktif</span>
          </div>

          <div className="flex overflow-x-auto gap-3.5 pb-2 scrollbar-none snap-x snap-mandatory">
            {courses.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedCourse(item)}
                className="min-w-[210px] w-[210px] bg-white rounded-xl shadow-xs border border-slate-150 overflow-hidden flex flex-col snap-start hover:shadow-sm cursor-pointer"
              >
                <div className="h-28 w-full relative bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 bg-green-700 text-white text-[9px] font-bold px-2 py-0.5 rounded-full leading-none">
                    Subsidi RT
                  </div>
                </div>

                <div className="p-3 flex flex-col flex-grow">
                  <span className="text-[9px] text-[#40916c] font-bold uppercase tracking-wide">{item.instructor}</span>
                  <h4 className="font-bold text-xs text-slate-800 line-clamp-1 mt-0.5 leading-normal">{item.title}</h4>
                  
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs mt-2 select-none">
                    <span className="material-symbols-outlined text-[13px]">schedule</span>
                    <span className="text-[9px] font-semibold text-slate-500">{item.instructorTitle} • Online &amp; Offline</span>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between border-t border-slate-50 pt-2 shrink-0">
                    <span className="font-extrabold text-xs text-green-700">Rp{item.price.toLocaleString('id-ID')}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onApplyCourse(item);
                      }}
                      className="bg-green-700 hover:bg-green-800 text-white font-bold text-[9px] px-3.5 py-1 rounded-lg shadow-xs"
                    >
                      Daftar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Local Private Tutors Directory */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-xs text-slate-800 leading-none">Bimbel &amp; Tutor Privat</h3>
          </div>
          
          <div className="space-y-3">
            {[
              { id: '1', name: 'Zahra Ainun, S.Pd', subject: 'Matematika &amp; Sains SD/SMP', rate: 'Rp45.000/jam', desc: 'Sertifikasi lulusan UPI, berpengalaman membimbing Olimpiade anak.' },
              { id: '2', name: 'Bimo Wicaksono', subject: 'Bahasa Inggris Anak &amp; TOEFL', rate: 'Rp60.000/jam', desc: 'Lulusan sastra Inggris, mengajar interaktif dengan metode permainan.' }
            ].map((tut) => (
              <div
                key={tut.id}
                className="flex items-center justify-between p-3 bg-white border border-slate-200/50 rounded-xl hover:bg-slate-50/20 shadow-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-green-50 text-green-700 font-extrabold flex items-center justify-center text-sm shrink-0 border border-green-100">
                    {tut.name.substring(0, 1)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-xs text-slate-800 truncate leading-snug">{tut.name}</h4>
                    <p className="text-[9.5px] text-slate-500 truncate" dangerouslySetInnerHTML={{ __html: tut.subject }}></p>
                    <p className="text-[8.5px] text-green-700 font-bold mt-0.5">{tut.rate}</p>
                  </div>
                </div>

                <button
                  onClick={() => alert(`Simulasi: Menghubungi tutor ${tut.name} via Chat!`)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-800 transition-colors"
                >
                  <span className="material-symbols-outlined text-sm font-semibold leading-none">chat</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Scholarships Application Form container representation */}
        <section className="pb-6">
          <h3 className="font-bold text-xs text-slate-800 mb-3 select-none">Pendaftaran Beasiswa Desa</h3>

          {beasiswaSent ? (
            <div className="p-4 bg-green-50 border border-green-200 rounded-2xl text-center flex flex-col items-center gap-2 shadow-xs select-none">
              <span className="material-symbols-outlined text-green-700 text-3xl font-bold animate-bounce-slow">workspace_premium</span>
              <h4 className="font-bold text-xs text-green-900 leading-tight">Pengajuan Terkirim Berhasil!</h4>
              <p className="text-[10px] text-green-700 leading-normal max-w-[90%]">
                Pengajuan Beasiswa Vokasi Anda sedang diproses oleh Tim Admin RT/RW NusaHub. Tim akan menghubungi Anda via WhatsApp dalam 48 jam.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleBeasiswaSubmit}
              className="bg-white border border-slate-200 p-4.5 rounded-2xl flex flex-col gap-3 shadow-xs font-sans text-xs"
            >
              <div className="flex flex-col gap-1">
                <label className="text-slate-500 font-bold mb-1">Nama Lengkap Pemohon</label>
                <input
                  type="text"
                  className="h-10 px-3 cursor-text text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-green-600 focus:border-green-600"
                  placeholder="Contoh: Muhammad Zidan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-slate-500 font-bold mb-1">Kursus yang Diinginkan</label>
                <input
                  type="text"
                  className="h-10 px-3 cursor-text text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-green-600 focus:border-green-600"
                  placeholder="Contoh: English for Marketplace"
                  value={formData.courseTitle}
                  onChange={(e) => setFormData({ ...formData, courseTitle: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-slate-500 font-bold mb-1">Upload KTP/Surat Keterangan RW (Link/Teks)</label>
                <input
                  type="text"
                  className="h-10 px-3 cursor-text text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-green-600 focus:border-green-600"
                  placeholder="Contoh: ktp-zidan-rt04.pdf"
                  value={formData.docUrl}
                  onChange={(e) => setFormData({ ...formData, docUrl: e.target.value })}
                />
              </div>

              {errorMsg && (
                <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 font-semibold rounded-lg text-[10px] leading-tight mb-1">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                className="mt-2 w-full bg-green-700 hover:bg-green-800 text-white font-bold py-2.5 rounded-xl shadow-xs active:scale-95 transition-transform"
              >
                Kirim Berkas Beasiswa
              </button>
            </form>
          )}
        </section>

      </div>

      {/* Course Detail Modal Dialog Sheet */}
      {selectedCourse && (
        <div className="fixed inset-0 z-100 flex items-end justify-center bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-sm bg-white rounded-t-[28px] overflow-hidden shadow-2xl flex flex-col max-h-[85vh] animate-slide-up border-t border-slate-200 font-sans text-xs">
            {/* Swiper/Image Header */}
            <div className="relative h-48 w-full bg-slate-105 shrink-0">
              <img
                src={selectedCourse.image}
                alt={selectedCourse.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedCourse(null)}
                className="absolute top-4 right-4 bg-slate-900/60 p-1.5 rounded-full text-white hover:bg-slate-900/80 transition-colors flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-sm font-bold">close</span>
              </button>
            </div>

             {/* Modal Body */}
            <div className="p-5 overflow-y-auto flex flex-col gap-3.5">
              <div className="flex flex-col">
                <span className="text-[10px] text-green-700 font-bold uppercase tracking-wide">{selectedCourse.instructor}</span>
                <h3 className="font-extrabold text-sm leading-snug text-slate-800 mt-0.5">{selectedCourse.title}</h3>
              </div>

              <div className="grid grid-cols-2 gap-2 w-full bg-slate-50 p-3 rounded-xl border border-slate-100/50">
                <div>
                  <p className="text-[9px] text-slate-400 font-semibold font-sans">Sertifikasi</p>
                  <p className="text-xs font-bold text-slate-700 mt-1">{selectedCourse.instructorTitle}</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 font-semibold font-sans">Tingkat Kesulitan</p>
                  <p className="text-xs font-bold text-slate-700 mt-1">Sertifikat Resmi</p>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-xs text-slate-800 mb-1 leading-none">Deskripsi Singkat</h4>
                <p className="text-[11px] text-slate-505 leading-relaxed">
                  Belajar keterampilan praktis bersama komunitas NusaHub demi kemandirian UMKM Anda. Dibingkai dengan kurikulum tulus yang gampang dikuasai bagi pemula di Indonesia.
                </p>
              </div>

              <div className="flex items-center gap-1.5 p-3 rounded-xl border border-[#40916c]/30 bg-[#DCFCE7]/40 text-[#1b4332] text-[10px]">
                <span className="material-symbols-outlined text-sm font-bold select-none leading-none">task_alt</span>
                <p className="font-semibold leading-relaxed">Kelulusan dijamin memperoleh voucher sertifikasi serta modal usaha modal awal!</p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between shrink-0">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-semibold">Investasi Belajar</span>
                <span className="font-extrabold text-xs text-green-700 mt-1 select-none">Rp{selectedCourse.price.toLocaleString('id-ID')}</span>
              </div>
              
              <button
                onClick={() => {
                  onApplyCourse(selectedCourse);
                  setSelectedCourse(null);
                }}
                className="bg-green-700 hover:bg-green-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-md active:scale-95 transition-transform"
              >
                Daftar Sekarang
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
