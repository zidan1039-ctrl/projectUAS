/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'Warga' | 'UMKM' | 'Penyedia Jasa';

export interface UserSession {
  name: string;
  avatar: string;
  role: UserRole;
  location: string;
  verified: boolean;
  transactionsCount: number;
  activitiesCount: number;
  reviewsCount: number;
}

export interface Product {
  id: string;
  name: string;
  category: 'Makanan' | 'Kerajinan' | 'Fashion' | 'Pertanian';
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  seller: string;
  description: string;
  isNew?: boolean;
}

export interface ServiceProvider {
  id: string;
  name: string;
  category: 'Elektronik' | 'Pertukangan' | 'Kebersihan' | 'Otomotif';
  title: string;
  price: number;
  unit: string; // e.g., 'sesi', 'hari', 'kunjung'
  rating: number;
  reviewsCount: number;
  distance: string;
  image: string;
  description: string;
  experience: string;
  hours: string;
  location: string;
  verified?: boolean;
}

export interface CitizenEvent {
  id: string;
  title: string;
  category: 'Posyandu' | 'Rapat RT' | 'Kerja Bakti' | 'Umum';
  date: number; // day of October 2023
  month: string; // "OKT"
  time: string;
  location: string;
  tag: 'WAJIB' | 'UMUM' | 'PENGURUS';
  registered: boolean;
  membersAvatars: string[];
}

export interface CommunityClub {
  id: string;
  name: string;
  category: 'Hobi' | 'Olahraga' | 'Religi' | 'Sosial';
  membersCount: number;
  image: string;
  description: string;
  joined: boolean;
}

export interface EducationCourse {
  id: string;
  title: string;
  category: 'Vokasi' | 'Bahasa' | 'Akademik' | 'Keterampilan';
  instructor: string;
  instructorTitle: string;
  rating: number;
  reviewCount: number;
  price: number;
  image: string;
  isNew?: boolean;
  isPopular?: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  location: string;
  availability: string;
  image: string;
  verified: boolean;
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  distance: string;
  rating: number;
  image: string;
  bpjs: boolean;
  pharmacy24: boolean;
}

export interface Transaction {
  id: string;
  type: 'Beli UMKM' | 'Booking Jasa' | 'Booking Dokter' | 'Pendaftaran Event' | 'Rekomendasi Kursus';
  itemName: string;
  price: number;
  date: string;
  status: 'Diproses' | 'Selesai' | 'Dibatalkan';
  image?: string;
}

export interface ActiveSOS {
  active: boolean;
  type: 'Medis' | 'Keamanan' | 'Kebakaran' | 'Lapor Warga' | null;
  timestamp?: string;
  message?: string;
}
