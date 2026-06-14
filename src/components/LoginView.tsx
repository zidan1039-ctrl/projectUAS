/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserRole } from '../types';

interface LoginViewProps {
  onLoginSuccess: (user: {
    name: string;
    avatar: string;
    location: string;
    role: UserRole;
  }) => void;
}

interface SimulatedAccount {
  name: string;
  avatar: string;
  location: string;
  phone: string;
  nik: string;
  pin: string;
  role: UserRole;
  badge: string;
}

const SIMULATED_ACCOUNTS: SimulatedAccount[] = [
  {
    name: 'Muhammad Zidan',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
    location: 'Sentul, Bogor',
    phone: '081234567890',
    nik: '3201012345678901',
    pin: '1234',
    role: 'Warga',
    badge: 'Warga RT 04'
  },
  {
    name: 'Siti Aminah',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    location: 'Cibinong, Bogor',
    phone: '089876543210',
    nik: '3201019876543210',
    pin: '1234',
    role: 'UMKM',
    badge: 'Penjual Keripik'
  },
  {
    name: 'Pak Budi Jasa',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    location: 'Sukaraja, Bogor',
    phone: '087711223344',
    nik: '3201021122334455',
    pin: '1234',
    role: 'Penyedia Jasa',
    badge: 'Teknisi AC'
  }
];

export default function LoginView({ onLoginSuccess }: LoginViewProps) {
  const [loginMethod, setLoginMethod] = useState<'phone' | 'nik'>('phone');
  const [phoneInput, setPhoneInput] = useState('');
  const [nikInput, setNikInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  
  // States for dynamic register form
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regNik, setRegNik] = useState('');
  const [regRole, setRegRole] = useState<UserRole>('Warga');
  const [regLocation, setRegLocation] = useState('Sentul, Bogor');
  const [regPin, setRegPin] = useState('');

  // UI utility states
  const [showPin, setShowPin] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Quick Action: Pre-fill & Instant login
  const handleQuickLogin = (account: SimulatedAccount) => {
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(`Halo kembali, ${account.name}!`);
    
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        name: account.name,
        avatar: account.avatar,
        location: account.location,
        role: account.role
      });
    }, 1000);
  };

  const validatePhone = (phone: string) => {
    return phone.length >= 10 && phone.length <= 13;
  };

  const validateNik = (nik: string) => {
    return nik.length === 16;
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    // Dynamic field values
    const credential = loginMethod === 'phone' ? phoneInput : nikInput;
    
    if (!credential) {
      setErrorMessage(loginMethod === 'phone' ? 'Silakan masukkan Nomor HP Anda' : 'Silakan masukkan 16 digit NIK Anda');
      return;
    }

    if (loginMethod === 'phone' && !validatePhone(phoneInput)) {
      setErrorMessage('Format Nomor HP tidak sesuai (10-13 digit angka)');
      return;
    }

    if (loginMethod === 'nik' && !validateNik(nikInput)) {
      setErrorMessage('Nomor Induk Kependudukan (NIK) harus tepat 16 digit');
      return;
    }

    if (!pinInput || pinInput.length < 4) {
      setErrorMessage('Kata Sandi / PIN minimum terdiri dari 4 digit');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      // Check simulated accounts database first
      const accountMatch = SIMULATED_ACCOUNTS.find(acc => {
        if (loginMethod === 'phone') {
          return acc.phone === phoneInput && acc.pin === pinInput;
        } else {
          return acc.nik === nikInput && acc.pin === pinInput;
        }
      });

      // Also check custom accounts in localStorage
      const customUsersStr = localStorage.getItem('nh_registered_warga');
      let customMatchObj = null;
      if (customUsersStr) {
        try {
          const customUsers: SimulatedAccount[] = JSON.parse(customUsersStr);
          customMatchObj = customUsers.find(acc => {
            if (loginMethod === 'phone') {
              return acc.phone === phoneInput && acc.pin === pinInput;
            } else {
              return acc.nik === nikInput && acc.pin === pinInput;
            }
          });
        } catch (err) {
          console.error(err);
        }
      }

      const matchUser = accountMatch || customMatchObj;

      if (matchUser) {
        setSuccessMessage(`Login Berhasil! Selamat datang di NusaHub.`);
        setTimeout(() => {
          setIsLoading(false);
          onLoginSuccess({
            name: matchUser.name,
            avatar: matchUser.avatar,
            location: matchUser.location,
            role: matchUser.role
          });
        }, 800);
      } else {
        setIsLoading(false);
        // Fallback for demo: if password is '1234' on any custom input, auto-create a user on the fly!
        if (pinInput === '1234') {
          const fallbackName = loginMethod === 'phone' ? `Warga +62${phoneInput}` : `Warga NIK ${nikInput.substring(0,6)}`;
          setSuccessMessage(`PIN Terkonfirmasi. Membuat akun demo...`);
          setTimeout(() => {
            onLoginSuccess({
              name: fallbackName,
              avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
              location: 'Sentul, Bogor',
              role: 'Warga'
            });
          }, 800);
        } else {
          setErrorMessage('Kombinasi Nomor HP/NIK dan PIN tidak sesuai. Gunakan "1234" untuk login instan.');
        }
      }
    }, 1200);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!regName.trim()) {
      setErrorMessage('Nama Lengkap Warga wajib diisi');
      return;
    }
    if (!regPhone || regPhone.length < 10) {
      setErrorMessage('Nomor HP tidak valid (min 10 digit)');
      return;
    }
    if (!regNik || regNik.length !== 16) {
      setErrorMessage('NIK wajib diisi tepat 16 digit');
      return;
    }
    if (!regPin || regPin.length < 4) {
      setErrorMessage('Pilih PIN login minimal 4 digit angka');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const newUser: SimulatedAccount = {
        name: regName,
        phone: regPhone,
        nik: regNik,
        role: regRole,
        location: regLocation,
        pin: regPin,
        avatar: 'https://lh3.googleusercontent.com/a/default-user=s80-c',
        badge: regRole === 'Warga' ? 'Warga Tetangga' : regRole === 'UMKM' ? 'Mitra UMKM' : 'Penyedia Jasa'
      };

      // Save custom user to local list
      const existingStr = localStorage.getItem('nh_registered_warga');
      let currentUsersListList: SimulatedAccount[] = [];
      if (existingStr) {
        try {
          currentUsersListList = JSON.parse(existingStr);
        } catch (e) {
          // ignore
        }
      }
      currentUsersListList.push(newUser);
      localStorage.setItem('nh_registered_warga', JSON.stringify(currentUsersListList));

      setSuccessMessage(`Pendaftaran Sukses! Selamat datang, ${regName}.`);
      setTimeout(() => {
        setIsLoading(false);
        onLoginSuccess({
          name: newUser.name,
          avatar: newUser.avatar,
          location: newUser.location,
          role: newUser.role
        });
      }, 1000);
    }, 1200);
  };

  return (
    <div className="flex-grow flex flex-col justify-between overflow-y-auto bg-slate-50 relative select-none font-sans min-h-full pb-6">
      
      {/* Background Decorative Gradient Wave */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-green-700/15 via-green-600/5 to-transparent z-0 pointer-events-none"></div>

      {/* Top Header Logotype & Welcome Message */}
      <div className="px-6 pt-10 text-center z-10 flex flex-col items-center">
        <div className="w-14 h-14 bg-green-700 rounded-2xl flex items-center justify-center shadow-lg shadow-green-700/10 mb-3 border-2 border-white">
          <span className="material-symbols-outlined text-white text-3xl font-bold">hub</span>
        </div>
        <h1 className="text-xl font-extrabold text-slate-800 tracking-tight leading-none">NusaHub</h1>
        <p className="text-[10px] uppercase font-bold tracking-widest text-green-700 mt-1">Super-App Lokal Mandiri</p>
        <p className="text-xs text-slate-400 font-medium max-w-[85%] mt-2 leading-relaxed">
          Platform terintegrasi warga, UMKM, jasa lokal kependudukan &amp; penanganan darurat
        </p>
      </div>

      {/* Auth Card form */}
      <div className="px-5 mt-4 z-10 flex-grow flex flex-col justify-center">
        <div className="bg-white rounded-3xl border border-slate-150 p-5 shadow-xl shadow-slate-100/40 relative overflow-hidden">
          
          {/* Header Actions within form card (Login Tag vs Register Tag) */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-4">
            <h2 className="font-extrabold text-sm text-slate-800">
              {isRegisterMode ? 'Daftar Identitas Warga' : 'Verifikasi Keanggotaan'}
            </h2>
            <button
              onClick={() => {
                setErrorMessage(null);
                setSuccessMessage(null);
                setIsRegisterMode(!isRegisterMode);
              }}
              className="text-[10px] font-bold text-green-700 hover:text-green-800 flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-xs">
                {isRegisterMode ? 'login' : 'person_add'}
              </span>
              {isRegisterMode ? 'Sudah Ada Akun?' : 'Pendaftaran Baru'}
            </button>
          </div>

          {/* Feedback toasts */}
          {errorMessage && (
            <div className="mb-3.5 p-2.5 bg-red-50 border border-red-150 rounded-xl text-red-600 text-[10px] font-bold flex items-center gap-1.5 leading-snug">
              <span className="material-symbols-outlined text-sm shrink-0">error</span>
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="mb-3.5 p-2.5 bg-green-50 border border-green-150 rounded-xl text-green-700 text-[10px] font-bold flex items-center gap-1.5 leading-snug">
              <span className="material-symbols-outlined text-sm shrink-0">check_circle</span>
              <span>{successMessage}</span>
            </div>
          )}

          {/* Form Body Toggle */}
          {!isRegisterMode ? (
            /* LOGIN SCREEN STAGE */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {/* Login Tabs */}
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setLoginMethod('phone');
                    setErrorMessage(null);
                  }}
                  className={`text-[10px] font-bold py-2 rounded-lg transition-all flex items-center justify-center gap-1 ${
                    loginMethod === 'phone' ? 'bg-white text-green-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <span className="material-symbols-outlined text-xs">phone_iphone</span>
                  No. Handphone
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoginMethod('nik');
                    setErrorMessage(null);
                  }}
                  className={`text-[10px] font-bold py-2 rounded-lg transition-all flex items-center justify-center gap-1 ${
                    loginMethod === 'nik' ? 'bg-white text-green-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <span className="material-symbols-outlined text-xs">badge</span>
                  NIK Kependudukan
                </button>
              </div>

              {/* Login Inputs */}
              <div className="space-y-3.5">
                {loginMethod === 'phone' ? (
                  <div>
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Nomor Handphone Warga</label>
                    <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 focus-within:border-green-600 focus-within:bg-white transition-all h-10.5">
                      <span className="text-xs font-extrabold text-slate-500 pr-2 border-r border-slate-200">+62</span>
                      <input
                        type="tel"
                        maxLength={13}
                        placeholder="81234567890"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-transparent text-xs text-slate-800 font-bold focus:outline-none px-2 tracking-wide"
                      />
                      <span className="material-symbols-outlined text-slate-450 text-sm select-none">phone</span>
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">NIK (Nomor Induk Kependudukan)</label>
                    <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 focus-within:border-green-600 focus-within:bg-white transition-all h-10.5">
                      <input
                        type="text"
                        maxLength={16}
                        placeholder="320101XXXXXXXXXX"
                        value={nikInput}
                        onChange={(e) => setNikInput(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-transparent text-xs text-slate-800 font-bold focus:outline-none tracking-widest"
                      />
                      <span className="material-symbols-outlined text-slate-450 text-sm select-none">fingerprint</span>
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">PIN / Sandi Pengaman</label>
                    <span className="text-[8.5px] text-slate-400 italic">Gunakan "1234" untuk akun demo</span>
                  </div>
                  
                  <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 focus-within:border-green-600 focus-within:bg-white transition-all h-10.5">
                    <input
                      type={showPin ? 'text' : 'password'}
                      pattern="\d*"
                      maxLength={6}
                      placeholder="PIN keamanan 4-6 digit"
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-transparent text-xs text-slate-800 font-extrabold focus:outline-none tracking-widest placeholder:tracking-normal placeholder:font-semibold"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPin(!showPin)}
                      className="text-slate-450 hover:text-slate-600 flex items-center"
                    >
                      <span className="material-symbols-outlined text-sm">
                        {showPin ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Action submission button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-green-700 hover:bg-green-800 text-white font-extrabold text-xs py-3 rounded-2xl flex items-center justify-center gap-1.5 transition-all select-none shadow-md shadow-green-700/10 hover:-translate-y-0.5 disabled:opacity-75 disabled:transform-none"
              >
                {isLoading ? (
                  <>
                    <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-1"></span>
                    Menghubungkan Server RT...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm font-bold">verified</span>
                    Verifikasi Keanggotaan
                  </>
                )}
              </button>
            </form>
          ) : (
            /* REGISTER SCREEN STAGE */
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Nama Lengkap Sesuai KTP</label>
                <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 focus-within:border-green-600 focus-within:bg-white transition-all h-10">
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Muhammad Zidan"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full bg-transparent text-xs text-slate-800 font-bold focus:outline-none"
                  />
                  <span className="material-symbols-outlined text-slate-450 text-sm select-none">person</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">No. Handphone (WA)</label>
                  <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-2.5 focus-within:border-green-600 focus-within:bg-white transition-all h-10">
                    <input
                      type="tel"
                      required
                      placeholder="0812345678"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-transparent text-xs text-slate-800 font-bold focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">NIK KTP (16-Digit)</label>
                  <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-2.5 focus-within:border-green-600 focus-within:bg-white transition-all h-10">
                    <input
                      type="text"
                      maxLength={16}
                      required
                      placeholder="320101..."
                      value={regNik}
                      onChange={(e) => setRegNik(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-transparent text-xs text-slate-800 font-bold focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Domisili Warga</label>
                  <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-2.5 focus-within:border-green-600 focus-within:bg-white transition-all h-10">
                    <input
                      type="text"
                      required
                      placeholder="Sentul, Bogor"
                      value={regLocation}
                      onChange={(e) => setRegLocation(e.target.value)}
                      className="w-full bg-transparent text-xs text-slate-800 font-bold focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Jenis PIN Pengaman</label>
                  <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-2.5 focus-within:border-green-600 focus-within:bg-white transition-all h-10">
                    <input
                      type="password"
                      maxLength={6}
                      required
                      placeholder="PIN Angka"
                      value={regPin}
                      onChange={(e) => setRegPin(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-transparent text-xs text-slate-850 font-bold focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Peran Utama di NusaHub</label>
                <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                  {(['Warga', 'UMKM', 'Penyedia Jasa'] as UserRole[]).map((r) => (
                    <button
                      type="button"
                      key={r}
                      onClick={() => setRegRole(r)}
                      className={`text-[8.5px] font-bold py-1.5 rounded-lg transition-all ${
                        regRole === r ? 'bg-green-700 text-white shadow-xs' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {r === 'Warga' ? 'Penduduk' : r === 'UMKM' ? 'UMKM' : 'Pekerja Jasa'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Register Submission Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-green-700 hover:bg-green-800 text-white font-extrabold text-xs py-2.5 rounded-2xl flex items-center justify-center gap-1.5 transition-all select-none shadow-md shadow-green-700/10 hover:-translate-y-0.5 disabled:opacity-75 disabled:transform-none"
              >
                {isLoading ? (
                  <>
                    <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-1"></span>
                    Mendaftarkan Data...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm font-bold">person_add</span>
                    Daftar &amp; Masuk Ke Aplikasi
                  </>
                )}
              </button>
            </form>
          )}

        </div>
      </div>

      {/* DEV QUICK ACCOUNTS SELECTION PANEL */}
      <div className="px-5 mt-6 z-10 select-none">
        <div className="bg-slate-200/40 border border-slate-200 rounded-3xl p-4.5">
          <div className="flex items-center gap-1.5 mb-2.5">
            <span className="material-symbols-outlined text-green-700 text-base font-bold">supervised_user_circle</span>
            <p className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">Demo / Simulasi Login Instan</p>
          </div>
          <p className="text-[9px] text-slate-500 font-medium leading-relaxed mb-3.5">
            Klik kartu di bawah untuk langsung berpindah peran dan masuk ke aplikasi secara interaktif:
          </p>

          <div className="space-y-2">
            {SIMULATED_ACCOUNTS.map((acc, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleQuickLogin(acc)}
                className="w-full bg-white hover:bg-green-50/15 border border-slate-150 p-2.5 rounded-2xl flex items-center justify-between gap-3 text-left transition-all hover:scale-[1.01] hover:border-green-300 shadow-sm"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-slate-100 overflow-hidden border border-slate-100 shrink-0">
                    <img
                      src={acc.avatar}
                      alt={acc.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[10.5px] font-extrabold text-slate-850 leading-tight block truncate pr-1">{acc.name}</h4>
                    <p className="text-[8.5px] text-slate-400 font-semibold truncate leading-normal block mt-0.5">{acc.badge} • Pin: {acc.pin}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0 bg-green-50 text-green-700 px-2 py-1 rounded-xl text-[8px] font-bold">
                  {acc.role}
                  <span className="material-symbols-outlined text-[9px] font-extrabold">chevron_right</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
