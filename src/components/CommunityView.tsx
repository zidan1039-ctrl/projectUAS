/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CommunityClub } from '../types';

interface CommunityViewProps {
  communities: CommunityClub[];
  onJoinCommunity: (clubId: string) => void;
  onCreateCommunity: (newClub: Omit<CommunityClub, 'id' | 'joined'>) => void;
}

type CommunityCat = 'Semua' | 'Hobi' | 'Olahraga' | 'Religi' | 'Sosial';

export default function CommunityView({ communities, onJoinCommunity, onCreateCommunity }: CommunityViewProps) {
  const [activeCat, setActiveCat] = useState<CommunityCat>('Semua');
  const [showAddForm, setShowAddForm] = useState(false);
  const [search, setSearch] = useState('');
  
  // New Community Form State
  const [formName, setFormName] = useState('');
  const [formCat, setFormCat] = useState<'Hobi' | 'Olahraga' | 'Religi' | 'Sosial'>('Hobi');
  const [formDesc, setFormDesc] = useState('');
  const [errorMsg, setFormErrorMsg] = useState('');

  // Filter listings
  const filteredClubs = communities.filter((c) => {
    const matchesCategory = activeCat === 'Semua' || c.category === activeCat;
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formDesc.trim()) {
      setFormErrorMsg('Semua kolom wajib diisi!');
      return;
    }

    onCreateCommunity({
      name: formName,
      category: formCat,
      description: formDesc,
      membersCount: Math.floor(Math.random() * 50) + 12, // Random starting members
      image: formCat === 'Olahraga' 
        ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuBE6mahtADk48MbjkM0s3000nt5iaAIjBuxxXTbCVflNyW5OtsM1C298yU-AI1U7IxFMkXDxSv2CEjG7ugRKYC6dyn-Gyk-lXXsityP2gtKYkaaoVOOcJfa_eMJSMNeU2ijG3uSeqebqRr1wfAymlh2wtXv25pNDq_WH94VDUdli272vs1rSkmu2PUSI5IxVQSqAjKkWgDF94havGakgvOADtTikomtH4f2krxkcgPg_bQLwYAvrJrr6uhZeA2lTcxpF5xLx37nHhmY'
        : 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUO8sSI25gt3b5b51FWbPM9VogNKNcd1jrw3Slz5nwN02MNmvgHc7m3CTIdmsC9JmUZHWECzthoC9aNcq6dxA3qeSoKRg7i2l_0qashWoCzXTLDmRBzZHHQu7Y5-PU1GtKeNCpHBgoGptN0RueuBFoV7Tr0st439YLmIpmHuzWizkVavGj9zmzI8a82crZqLxqGKHtPz32nGzrk9XSzKMGccwj7ssoOb4GPA7K4zr0iZp8-9qglhFRdzy6nmHoDt23cDu7b6vfHDJf'
    });

    // Reset Form
    setFormName('');
    setFormCat('Hobi');
    setFormDesc('');
    setFormErrorMsg('');
    setShowAddForm(false);
  };

  return (
    <div className="flex-grow flex flex-col overflow-y-auto pb-28 text-slate-800">
      
      {/* Header */}
      <div className="bg-white px-4 pb-3 shadow-sm border-b border-gray-100 sticky top-0 z-30">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-green-700 text-[26px]">groups</span>
            <h1 className="text-base font-bold text-slate-900 leading-tight block">Komunitas Warga</h1>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <div className="flex items-center h-10 w-full bg-slate-50 border border-green-100 rounded-xl px-3 gap-2 focus-within:border-green-600 focus-within:ring-1 focus-within:ring-green-600 transition-all">
            <span className="material-symbols-outlined text-green-700 text-sm">search</span>
            <input
              type="text"
              className="bg-transparent border-none focus:outline-none focus:ring-0 w-full text-xs text-slate-800 placeholder-slate-400"
              placeholder="Cari klub hobi atau komunitas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Category Chips Scroll */}
      <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-none shrink-0 bg-white border-b border-slate-100">
        {(['Semua', 'Hobi', 'Olahraga', 'Religi', 'Sosial'] as CommunityCat[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`flex-none px-4 py-1.5 rounded-full text-xs font-semibold select-none transition-all ${
              activeCat === cat
                ? 'bg-green-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="px-4 space-y-5 mt-3">
        
        {/* Popular list */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-xs text-slate-800">Komunitas Populer</h3>
            <span className="text-[10px] text-slate-400 font-semibold">{filteredClubs.length} Klub</span>
          </div>

          <div className="flex overflow-x-auto gap-3.5 pb-2 scrollbar-none snap-x snap-mandatory">
            {filteredClubs.map((club) => (
              <div
                key={club.id}
                className="min-w-[260px] w-[260px] bg-white rounded-xl shadow-xs border border-slate-150 overflow-hidden flex flex-col snap-start hover:shadow-sm"
              >
                <div className="h-28 w-full relative bg-slate-100">
                  <img
                    src={club.image}
                    alt={club.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 bg-green-700/95 text-white px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
                    {club.category}
                  </div>
                </div>

                <div className="p-3 flex flex-col flex-grow">
                  <h4 className="font-bold text-xs text-slate-800 truncate leading-snug">{club.name}</h4>
                  
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs mt-1 selection:hidden select-none">
                    <span className="material-symbols-outlined text-sm font-semibold">groups</span>
                    <span className="text-[10px] font-semibold text-slate-500">{club.membersCount.toLocaleString('id-ID')} Anggota</span>
                  </div>

                  <p className="text-[10px] text-slate-400 line-clamp-2 mt-2 leading-relaxed h-7 shrink-0 text-ellipsis">
                    {club.description}
                  </p>

                  <button
                    onClick={() => onJoinCommunity(club.id)}
                    className={`mt-4 w-full py-1.5 rounded-lg font-bold text-[10px] shadow-xs active:scale-[0.98] transition-all ${
                      club.joined
                        ? 'bg-slate-100 text-slate-500 cursor-default'
                        : 'bg-green-700 text-white hover:bg-green-800'
                    }`}
                  >
                    {club.joined ? 'Sudah Bergabung' : 'Gabung Sekarang'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Activities column */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-xs text-slate-800 leading-none">Aktivitas Mendatang</h3>
          </div>
          
          <div className="space-y-3.5">
            {[
              { id: '1', title: 'Lari Pagi Bersama', date: '24', month: 'Okt', details: '06:00 WIB • Lapangan Merdeka', bg: 'bg-[#DCFCE7] text-green-700' },
              { id: '2', title: 'Workshop Lukis Kanvas', date: '26', month: 'Okt', details: '14:00 WIB • Bale Komunitas', bg: 'bg-indigo-50 text-indigo-700' },
            ].map((act) => (
              <div
                key={act.id}
                className="flex items-center gap-3 p-3 bg-white border border-slate-200/50 rounded-xl hover:bg-slate-50/20 shadow-xs cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center font-bold font-sans shrink-0 ${act.bg}`}>
                  <span className="text-[14px] leading-tight font-extrabold">{act.date}</span>
                  <span className="text-[8px] uppercase tracking-wider font-semibold leading-none">{act.month}</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-xs text-slate-800 truncate leading-snug">{act.title}</h4>
                  <p className="text-[10px] text-slate-500 truncate mt-0.5">{act.details}</p>
                </div>

                <span className="material-symbols-outlined text-slate-300">chevron_right</span>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Glass Banner - Triggers Add Club Form Modal */}
        <div className="relative rounded-2xl overflow-hidden bg-green-700 text-white p-5 shadow-sm">
          <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10">
            <h2 className="font-bold text-sm tracking-tight leading-snug">Punya Klub Hobi Sendiri?</h2>
            <p className="text-[11px] text-green-200 leading-relaxed mt-1">
              Daftarkan grup hobi atau komunitas keasrian Anda sekarang. Undang tetangga terdekat Anda untuk bergabung dan berkarya bersama di NusaHub!
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="mt-4 px-5 py-2 bg-white text-green-700 font-bold text-[10px] rounded-full shadow-md active:scale-95 transition-all outline-none"
            >
              Daftar Komunitas
            </button>
          </div>
        </div>

      </div>

      {/* Draft New Community Form Sheet */}
      {showAddForm && (
        <div className="fixed inset-0 z-100 flex items-end justify-center bg-black/60 backdrop-blur-xs animate-fade-in">
          <form
            onSubmit={handleFormSubmit}
            className="w-full max-w-sm bg-white rounded-t-[28px] overflow-hidden shadow-2xl flex flex-col max-h-[85vh] animate-slide-up border-t border-slate-200"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-4 py-3.5 bg-white border-b border-slate-100 shrink-0">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <span className="material-symbols-outlined text-sm font-bold p-1">close</span>
              </button>
              <h2 className="font-bold text-xs text-green-700">Daftar Komunitas</h2>
              <div className="w-6"></div>
            </div>

            {/* Scrollable form body */}
            <div className="p-5 overflow-y-auto flex flex-col gap-4 font-sans text-xs">
              {errorMsg && (
                <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 font-semibold rounded-lg text-[11px]">
                  {errorMsg}
                </div>
              )}

              <div className="flex flex-col gap-1">
                <label className="text-slate-500 font-bold text-xs mb-1">Nama Komunitas</label>
                <input
                  type="text"
                  className="h-10 px-3 cursor-text text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-green-600 focus:border-green-600"
                  placeholder="Contoh: Klub Catur Antar RT"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-slate-500 font-bold text-xs mb-1">Kategori</label>
                <select
                  className="h-10 px-3 text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-green-600 focus:border-green-600"
                  value={formCat}
                  onChange={(e) => setFormCat(e.target.value as any)}
                >
                  <option value="Hobi">Hobi</option>
                  <option value="Olahraga">Olahraga</option>
                  <option value="Religi">Religi</option>
                  <option value="Sosial">Sosial</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-slate-500 font-bold text-xs mb-1">Deskripsi Kegiatan</label>
                <textarea
                  rows={3}
                  className="p-3 text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-green-600 focus:border-green-600"
                  placeholder="Ceritakan kegiatan rukun warga atau tujuan dari komunitas ini..."
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-1.5 p-3 rounded-xl border border-blue-100 bg-blue-50/50 text-blue-700 text-[10px]">
                <span className="material-symbols-outlined text-sm font-semibold select-none">info</span>
                <p className="font-semibold leading-relaxed">Pendaftaran gratis. Akan diverifikasi dalam 24 jam oleh Ketua RW setempat.</p>
              </div>
            </div>

            {/* Bottom action bar */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="bg-white border border-slate-200 text-slate-500 font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="submit"
                className="bg-green-700 hover:bg-green-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-md active:scale-95 transition-transform"
              >
                Kirim Pendaftaran
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
