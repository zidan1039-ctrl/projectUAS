/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CitizenEvent } from '../types';

interface ActivityViewProps {
  events: CitizenEvent[];
  onRegisterEvent: (eventId: string) => void;
  onEventDetail: (event: CitizenEvent) => void;
}

type EventFilter = 'Semua Event' | 'Posyandu' | 'Rapat RT' | 'Kerja Bakti';

export default function ActivityView({ events, onRegisterEvent, onEventDetail }: ActivityViewProps) {
  const [activeFilter, setActiveFilter] = useState<EventFilter>('Semua Event');

  // Filter events dynamically
  const filteredEvents = events.filter((e) => {
    if (activeFilter === 'Semua Event') return true;
    return e.category === activeFilter;
  });

  const filters: EventFilter[] = ['Semua Event', 'Posyandu', 'Rapat RT', 'Kerja Bakti'];

  return (
    <div className="flex-grow flex flex-col overflow-y-auto pb-28 text-slate-800">
      
      {/* Header */}
      <div className="bg-white px-4 pb-3 shadow-sm border-b border-gray-100 sticky top-0 z-30">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-green-700 text-[26px]">event_note</span>
            <h1 className="text-base font-bold text-slate-900 leading-tight">Agenda Warga</h1>
          </div>
          <button className="text-green-700">
            <span className="material-symbols-outlined">calendar_month</span>
          </button>
        </div>
      </div>

      <div className="px-4 space-y-4 mt-3">
        
        {/* Calendar Summary Banner */}
        <div className="bg-green-700 rounded-xl p-4 text-white relative overflow-hidden shadow-xs">
          <div className="relative z-10">
            <h1 className="text-sm font-bold opacity-80 uppercase tracking-wider mb-0.5">Oktober 2023</h1>
            <p className="text-xs leading-relaxed max-w-[80%] font-medium">
              Ada {events.filter(e => !e.registered).length} agenda warga penting yang memerlukan kehadiran Anda minggu ini.
            </p>
          </div>
          
          <div className="absolute -right-4 -bottom-4 opacity-15 rotate-12">
            <span className="material-symbols-outlined text-[120px] leading-none">calendar_month</span>
          </div>
        </div>

        {/* Filter Chips Scroll */}
        <div className="flex gap-2 overflow-x-auto scrollbar-none py-1">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`flex-none px-4 py-1.5 rounded-full text-xs font-semibold select-none transition-all ${
                activeFilter === f
                  ? 'bg-green-100 text-green-800 shadow-xs border border-green-200'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-transparent'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Calendar Event List */}
        <div className="space-y-4">
          {filteredEvents.map((item) => (
            <div
              key={item.id}
              onClick={() => onEventDetail(item)}
              className="flex gap-3.5 bg-white border border-slate-200 p-3.5 rounded-2xl hover:bg-slate-50/40 hover:shadow-xs transition-all cursor-pointer relative"
            >
              {/* Date Badge */}
              <div className={`flex flex-col items-center justify-center min-w-[56px] h-14 rounded-xl text-center font-bold ${
                item.registered 
                  ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                  : 'bg-slate-100 text-slate-600 border border-slate-200'
              }`}>
                <span className="text-[14px] leading-tight shrink-0">{item.date}</span>
                <span className="text-[8px] leading-none tracking-widest">{item.month}</span>
              </div>

              {/* Event Info Details */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-1">
                  <h3 className="font-bold text-xs text-slate-800 truncate">{item.title}</h3>
                  <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full shrink-0 select-none ${
                    item.tag === 'WAJIB' 
                      ? 'bg-red-50 text-red-700' 
                      : item.tag === 'PENGURUS'
                        ? 'bg-blue-50 text-blue-700'
                        : 'bg-green-50 text-green-700'
                  }`}>
                    {item.tag}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-slate-500 mt-1.5 select-none">
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  <span className="text-[10px] truncate">{item.time}</span>
                </div>

                <div className="flex items-center gap-1 text-slate-500 mt-0.5 select-none">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  <span className="text-[10px] truncate">{item.location}</span>
                </div>

                {/* Sub row: Joined Avatars or Register Action Button */}
                <div className="mt-3.5 flex justify-between items-center bg-slate-50/50 p-1.5 rounded-lg border border-slate-100">
                  
                  {/* Neighbor Avatars */}
                  <div className="flex -space-x-1.5">
                    {item.membersAvatars.slice(0, 3).map((av, idx) => (
                      <img
                        key={idx}
                        src={av}
                        alt="Warga"
                        className="w-5 h-5 rounded-full border border-white object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                    {item.membersAvatars.length > 3 && (
                      <div className="w-5 h-5 rounded-full border border-white bg-slate-200 text-slate-700 text-[8px] font-bold flex items-center justify-center shrink-0">
                        +{item.membersAvatars.length - 3}
                      </div>
                    )}
                    {item.membersAvatars.length === 0 && (
                      <span className="text-[9px] text-slate-400 pl-1 font-medium select-none">Belum ada pendaftar</span>
                    )}
                  </div>

                  {item.registered ? (
                    <span className="text-green-700 font-bold text-[10px] flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-xs font-semibold">check_circle</span>
                      Sudah Terdaftar
                    </span>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRegisterEvent(item.id);
                      }}
                      className="bg-green-700 hover:bg-green-800 text-white font-bold text-[9px] px-3.5 py-1 rounded-lg shadow-xs active:scale-95 transition-transform"
                    >
                      Daftar Agenda
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State Card */}
        {filteredEvents.length === 0 && (
          <div className="p-8 text-center bg-slate-50 border border-dashed border-slate-200 rounded-2xl flex flex-col items-center">
            <span className="material-symbols-outlined text-slate-400 text-3xl mb-1.5">add_circle</span>
            <p className="text-slate-500 text-xs font-medium">Belum ada agenda lain untuk kategori ini.</p>
          </div>
        )}

      </div>
    </div>
  );
}
