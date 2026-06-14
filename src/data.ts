/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, ServiceProvider, CitizenEvent, CommunityClub, EducationCourse, Doctor, Clinic } from './types';

export const INITIAL_USER = {
  name: 'Zidan Ramadhan',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcigzeK239tj9-eoSvNkT5q3Ij-vbff5lsJnFRoVIIlbXEXxazHfM9EZ0OQJUrw6LFJnDZKBfp-qs_dZBXdE5SIGLjX4Skq9vbEQfuBjOf6ueGMm2PHeTSmt7sj3kcbJ-Vaf0Tcv-ErCMzO420pEaCBgTDioXKdTQcTY5unrO1zl-GW0yv9nGQZT-sQpbK9peuyCcZad6L2EAh5zgY6JNB__iKyubTIQuJHM_ruzVkOOUGQ8JAcQW3DZ_DrexjtajDIqXPWk5RPaM3',
  role: 'Warga' as const,
  location: 'Jl. Melati, Jakarta',
  verified: true,
  transactionsCount: 12,
  activitiesCount: 5,
  reviewsCount: 8,
};

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Keripik Pisang Bu Sari',
    category: 'Makanan',
    price: 15000,
    rating: 4.8,
    reviewsCount: 156,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNP7jhrMqiKjBf39RODRlUei31nzPGqBUp5B7rjwb92ow__C3vb02fugQUzZecE9sJlNy7OzgNEngNcSf0txh1EK0FNrkN6S0iry-Xm7v5m6uR9GkNHvS0ziYUKPFAssR7efwJdcI4jn3XWC_DZpuUSstOdRTE94YffKwnH4dfKkGK54bUVXvpdjql2ME91CdKRPoZ3Pqgmu7K7FwFq9OqtouhH55JNpHtw26ddqrBgI14QB3WIsZcSafm7nz7ROf6rCQ-1x7AFiTW',
    seller: 'Bu Sari',
    description: 'Keripik pisang pilihan yang renyah dan manis rasa madu alami asli khas rumahan tanpa pemanis buatan.',
    isNew: true,
  },
  {
    id: 'p2',
    name: 'Sambal Trasi Asli',
    category: 'Makanan',
    price: 25000,
    rating: 4.9,
    reviewsCount: 92,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDI5J2auDrYdOtp0-4hNS1yXwG9ZatxHy_5STUSLM4lZLKN7SURtP2-FtJGUoXQ7JNWX4zw-X5KJGqjlvlesupkiAKAdxOwodKaXrw4sVQ2sK5xHQufzdtLlNW--Zgx5W9YKbQYClMcEkrmzW-IgVI42xbQeNNYyuYHpi_nP4Ejye7630EGeqrlHMdHfY1L5P-iTgKKKqpGILCUyp4mZydsSWwPWvoP5zYdvUFOKJLYpmzufA8x4-YD4wsb6MQeekYkg__NsQxuk9BR',
    seller: 'Dapur Bu Rudy',
    description: 'Sambal terasi udang khas jawa timur dengan kesegaran bumbu pilihan dan kepedasan yang pas di lidah.',
  },
  {
    id: 'p3',
    name: 'Tas Rotan Premium',
    category: 'Kerajinan',
    price: 125000,
    rating: 4.9,
    reviewsCount: 42,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC501Rv3GM0Cs4dkTbmzlQ2Wz-YgzgzHt8wZFX8YLLQA6DRqK5B8aTKXLMNeI4zJv1ERYUzOzDiO8MzGKSx4BpRdbCuG3RIizyUYNqg_D31bubWs1vDjM0mUxZMOhlsnxdmPjcGn7SX_uVi8rtWhKTX6xo8_MBwHpbE3hgdqg5R-vNFxpaznt2E9T6b8H3ktT1lEpSvo0MkLmoeePxuTnnXyF_MK-qMn6mxz1MjKI1uru_6Iyjv6d2fH2nN1p4JnO08QMru-3FBC-E9',
    seller: 'Anyaman Indah',
    description: 'Tas rotan bundar tradisional ditenun dengan tangan oleh pengrajin lokal berbakat menggunakan rotan alami premium.',
    isNew: true,
  },
  {
    id: 'p4',
    name: 'Sambal Cumi Asin',
    category: 'Makanan',
    price: 35000,
    rating: 4.7,
    reviewsCount: 110,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWGpY0JdWMKCHSjKoTZugrpsERZ6ComQsjLbh7tekT2yfEnrNzIcQ7eCc7PaJJbb7F42YRUvBaAnONsQrR-l4Cq5gadvqFXeFleEPDtoherzeka9cDmsxs5MJHEexNce2SmSSrZfVBL0CeUBRRr4yqajhtIQIxEKvVyvqw3DPLCmCo7erWBU_xz8sz4T54hr90ofZ2LHTOSjkTkLtziGhdPrPNgWg3vYd-RMBu8jxmpS6CZDqnpwyo1YBx8Gp35iH1oa5eoOAaZIDo',
    seller: 'Sambal Maknyus',
    description: 'Bumbu sambal cumi asin gurih nikmat sangat lezat disajikan dengan nasi hangat.',
  },
  {
    id: 'p5',
    name: 'Sabun Organik Lidah Buaya',
    category: 'Kerajinan',
    price: 22000,
    rating: 5.0,
    reviewsCount: 34,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn4x5dUReQeYa9doezcZpBx0EIfwi7aDSlnsYilU2bYclqAESZFSoMtMR_DVGZls9JJTXd7ZInQ6DDedu8-CAp8ivWTnBfbPMQ-Rsiyf2Ez6WjHR5osqf8oSxys4vCLfMt5GgL_ClXRZF5-gnb7TtZBmfHZO-_xXKFo-Xq6rxC-VevJetqgwgUuULfJvTEIz4YvTSSQS6yOc6sVZbaXObR7AYFsjQw3Upa6DOc1y17HJJedHMJzZQrrXE7jbPeG7Ps-GOAY4oGeDeV',
    seller: 'Alami Care',
    description: 'Sabun buatan tangan dengan lidah buaya organik dan esktrak daun mint untuk kesegaran kulit yang alami.',
  },
  {
    id: 'p6',
    name: 'Cokelat Artisan Bali',
    category: 'Makanan',
    price: 45000,
    rating: 4.8,
    reviewsCount: 88,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYpcANWavtAbOESsE57UakdoysrwfA_QUlAqQPQVMUkCEOcxJl38NdhMPOEmuYs4mzPuMtHDlTrIAeLHyR1A2h41KFUPC-7VYdoIyreSCRY7Q42YNLqNTGQl-SEHplQ7Q9ECzqRnsqFrMBr8tXaD3gSaV7HZdcNLhQsKEmKz21FMc9h-CTjIp16escwAc0sVqhF2ZEju-zVno66ofXIjwFVZsLw7CFcDF_DBkoLuhRjUmVb_IJgrLkrZ3u0mEnThgx5vX-zEKjnkfd',
    seller: 'Desa Cokelat',
    description: 'Cokelat batang artisan premium buatan lokal khas Bali, diproses dengan cara tradisional berstandar internasional.',
  },
  {
    id: 'p7',
    name: 'Syal Tenun Ikat',
    category: 'Fashion',
    price: 125000,
    rating: 4.9,
    reviewsCount: 65,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCb4gaV0PU6jhGccd88v6T6JP6RfgnEO30Iackg2v47OVlwDvArs33IdRBZj_n34kPaAg2HK3QPJxz9wkMcbE-Hw7-8yKpb_zFHKox37ehIb3knnSBGHWH0qG589Sd_3dqpNPg7KwcmeSRBR1IiFEjxisy1aQK9YPsU69rVM8wnpnBraUmDqkrIp4bJ9HCcr3QhjE7F3vwsz1lbABp1-AizQJuE6rA4gKBIM7o5KqRn8XPdVEjhQBBrt5YrHxq6X9eTBfQDoq0aK3gn',
    seller: 'Hapsari Tenun',
    description: 'Syal tenun ikat buatan pengrajin NTT dengan motif luhur warisan kebudayaan berserat halus tahan lama.',
  },
  {
    id: 'p8',
    name: 'Batik Tulis Eksklusif',
    category: 'Fashion',
    price: 350000,
    rating: 4.9,
    reviewsCount: 15,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0c4NPL3-Y0Me_Zs92BJweFSGCZ2OL6Zfj6ZSH1g_Zcydg8tfAM7F7OqpUzH1Bh1wtwNFGifV7U7_VAqbRHvoIJSieFnDS3GQaBmPIkSw3qig7TqjXQ6NtwK2c6zd8DKXqhNRUPKnFvPFbDo8MsXC-Llwvh7XWhB7aRgjJ91t0d_i2rihY64fuJOZ9yklWiI6sekPgvdlu1G8gha2Pv_OaZeBS7D8pGAnZ8FB9ZN_E0k0AA28al4TyFyzGlN3haYLdyEa6QI3KtCIn',
    seller: 'Nusa Batik',
    description: 'Kain batik tulis tradisional eksklusif dengan pewarnaan alami yang anggun dan berkelas.',
  }
];

export const SERVICES: ServiceProvider[] = [
  {
    id: 's1',
    name: 'Pak Slamet',
    title: 'Servis AC',
    category: 'Elektronik',
    price: 75000,
    unit: 'sesi',
    rating: 4.9,
    reviewsCount: 142,
    distance: '2 km',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlc__DHcBCu4CTTnPerC5nesgDk-Lj2Xd9NTgnqQY4DfYXS30VoVSEiIh6z-aGXyelsBh3FK-w1B2kxVZHRlchj8FD68kBFE3WVkIv2kBsjG9haXNeYXGi1Fk85t7wt95pZblR841SY0fuNYkjBevA4WpZH4cc0MTjJXG-eyc5VSMesD8BIORu9cYhgSAQrjkeRIBGb8wBpY5h8zZNiEjWD3DRhZF8Ov4-aWj5k4Rd3zm--8y23-vofJvDduT9K74S6J-mxnO2ZF5S',
    description: 'Ahli servis AC segala merk. Jujur, bertanggung jawab, dan bergaransi. Melayani cuci AC, isi freon, perbaikan kompresor, dan instalasi unit baru dengan standar profesional.',
    experience: '10+ Tahun',
    hours: '08:00 - 17:00',
    location: 'Jakarta Selatan',
    verified: true,
  },
  {
    id: 's2',
    name: 'Ibu Siti',
    title: 'Jasa Masak Harian',
    category: 'Kebersihan',
    price: 50000,
    unit: 'hari',
    rating: 4.8,
    reviewsCount: 85,
    distance: '1.5 km',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-w5SNXnIedFP_Bnu-6tg5Go9RwSDs1YQEG5utAXEzIVrib8aH8NDiArUDHXdc3GFs0tQdbu__x-hlIBb3VMd87NJSjYcYszdoHKjp9d1blYse0Wx57-cw3GPVtZdS0XmKnBkoX0VfenaQTUOF2kAEwVVmxg_XLwQ36pSOFC1MzkgLSCOx3jvmYSXQRQGw5DLtciwN1-9P3W5-3f9CIonfjXagw798Qga5n-7e3VkgPzkEFCTxkYxiWG_xnupNIUwHVxcKNeT1-Qbc',
    description: 'Menyediakan jasa katering rumahan harian dan masak porsi keluarga di dapur Anda. Bersih, higienis, bumbu buatan sendiri murni tanpa bahan pengawet.',
    experience: '6 Tahun',
    hours: '06:00 - 14:00',
    location: 'Jakarta Selatan',
    verified: true,
  },
  {
    id: 's3',
    name: 'Bang Jago',
    title: 'Tukang Ledeng',
    category: 'Pertukangan',
    price: 60000,
    unit: 'kunjung',
    rating: 4.7,
    reviewsCount: 50,
    distance: '3 km',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbKVuydsA1M7Z_TC5PmuFB3EqSlxee1iDefJX_yHbf5CO0cDNXoDjFHgMSb_8U6mCsYuUN2PDneTY26y73wWvN6jVUXPcg5c49HwsUAe-Cin2Q0MNB_Ei2VE6RPvTmdAKBVAdf08K95AWtzvgTNSaOMJpIRTihH11cGCC-Oe0AJlcUjsJ_Aeblo39OfVUiWpoDd4upiBvcfnb-ppTcJU0MAdm84N-OUGMWviIzu1UYID-eLGNqRomM01YhaRcAi-qMI0tE5bdR7lsz',
    description: 'Ahli memperbaiki kebocoran saluran pipa, kran rusak, tandon air bocor, hingga sedot wastafel yang tersumbat.',
    experience: '8 Tahun',
    hours: '07:30 - 18:00',
    location: 'Jakarta Selatan',
  }
];

export const EVENTS: CitizenEvent[] = [
  {
    id: 'e1',
    title: 'Posyandu Balita & Lansia Mawar',
    category: 'Posyandu',
    date: 12,
    month: 'OKT',
    time: '08:00 - 11:00 WIB',
    location: 'Balai RW 08',
    tag: 'WAJIB',
    registered: true,
    membersAvatars: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAkcRbS9dJHoXKTaso7RscK3QrPf9F-LTywcZrZQJ1KjloY70PZKGx4kLFryPMKekkV8OjHKy30VRTVshhjG0svd3gKp2V9JcNE_txCL5IIHwjhKlK-SMOXz4inXJDWlUo9MsOPneTKDPzX3prbhl3QVkQv6hUKKCjtU2zP0kMB9fzTdEU2ANliTNG7sVI11mxZtHVYj7A4_XREf2X8gLSsF_SgAuDqQgNmIpkMeH-XvltkTMdmxU9zX6jEcMVt4Mo901wRbEjdFZx4',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDCcCbt-CHhA9Exv_AGI_7wzZ0UisvnWM_TtqatUEkuH1U5N_e--aEnlkutRKE9P1bwUaIm_hosmy1qc4dwKjzHVgcmaF9uMxSbZoZt9IVjKAoLfqLemKZAWznKd5xD4BzCMbrAg4eg5mr0EIOiXhIwu15rmSzgwlSrLSvJ-6DsA3MLRHIEs-jtJCmIiAfFVokde-DsRvhE5fimQVxX7V0TIZ8OhwZWvMkAVAUAvHfea9hy_Ptt55GQh9KvQ3H9rMZVVBCpx0-LIc0P'
    ]
  },
  {
    id: 'e2',
    title: 'Kerja Bakti Lingkungan',
    category: 'Kerja Bakti',
    date: 15,
    month: 'OKT',
    time: '06:30 - Selesai',
    location: 'Lapangan RT 05',
    tag: 'UMUM',
    registered: false,
    membersAvatars: []
  },
  {
    id: 'e3',
    title: 'Rapat Pengurus RT',
    category: 'Rapat RT',
    date: 18,
    month: 'OKT',
    time: '19:30 - 21:00 WIB',
    location: 'Rumah Ketua RT',
    tag: 'PENGURUS',
    registered: false,
    membersAvatars: []
  }
];

export const COMMUNITIES: CommunityClub[] = [
  {
    id: 'c1',
    name: 'Klub Sepeda Warga',
    category: 'Olahraga',
    membersCount: 1200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBE6mahtADk48MbjkM0s3000nt5iaAIjBuxxXTbCVflNyW5OtsM1C298yU-AI1U7IxFMkXDxSv2CEjG7ugRKYC6dyn-Gyk-lXXsityP2gtKYkaaoVOOcJfa_eMJSMNeU2ijG3uSeqebqRr1wfAymlh2wtXv25pNDq_WH94VDUdli272vs1rSkmu2PUSI5IxVQSqAjKkWgDF94havGakgvOADtTikomtH4f2krxkcgPg_bQLwYAvrJrr6uhZeA2lTcxpF5xLx37nHhmY',
    description: 'Gowes bareng setiap Minggu pagi menyusuri jalur hijau perumahan dan sekitarnya.',
    joined: true,
  },
  {
    id: 'c2',
    name: 'Pengajian Ibu-ibu Sakinah',
    category: 'Religi',
    membersCount: 850,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUO8sSI25gt3b5b51FWbPM9VogNKNcd1jrw3Slz5nwN02MNmvgHc7m3CTIdmsC9JmUZHWECzthoC9aNcq6dxA3qeSoKRg7i2l_0qashWoCzXTLDmRBzZHHQu7Y5-PU1GtKeNCpHBgoGptN0RueuBFoV7Tr0st439YLmIpmHuzWizkVavGj9zmzI8a82crZqLxqGKHtPz32nGzrk9XSzKMGccwj7ssoOb4GPA7K4zr0iZp8-9qglhFRdzy6nmHoDt23cDu7b6vfHDJf',
    description: 'Kajian rutin keagamaan mingguan dan kegiatan aksi sosial dakwah antar warga.',
    joined: false,
  },
  {
    id: 'c3',
    name: 'Komunitas Seni Lukis',
    category: 'Hobi',
    membersCount: 180,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7xb13QGihsnJ5NH21CfWvRzcBIBdGAWCfDtj1U05oZZei5JzdzpG_KkRi5ONSg_yAf0E-WQ_XCb4mv_WDD4Oaj6HF6jM4Bi22y477_S3c5rc1KXulqyZhDsGBk1iCNYjVY5oEJrQ5CwCCeX4GltOKmYXiggGHAfloeiGGEJkWNu84d5gfJGHfCJytdzEY-nDXREDnlYriLj-ATr29lLKw99t83G_HBKvwq0XjjH-x-w2GLq2VqEg-ZJb3hpkxJ4n93szZ7uL9MdrU',
    description: 'Menggambar dan melukis bersama tetangga setiap hari Sabtu sore di balai RT.',
    joined: false,
  }
];

export const COURSES: EducationCourse[] = [
  {
    id: 'e_c1',
    title: 'Kursus Jahit Dasar',
    category: 'Vokasi',
    instructor: 'Ibu Ratna',
    instructorTitle: 'Pro Penjahit Kebaya',
    rating: 4.8,
    reviewCount: 120,
    price: 50000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBo_M-uI0kYBXDkO2w77AaOh8MiUCONUxR9iQivZHgUuggFGWSePH0pDHFJqabPNNarauNaKST_KwOIKuxYRByOm-d2-NtL17wS4_YYXK-x7E7UoAXmgTzwL8Jc8OSPgFo4x05uUN_1JKCGDbeOlQ7uMb_2ZRZlDWyC5SqsW60WFieI-kgZ89uP2tFfY8WtMSXzQ5JGiSNHKJc20KNKZcFHs0W2GzFTdqHQdZyJli25ownNPIG5uOIwFigcz02f5hVxSHdHOqCiXKCy',
    isNew: true,
  },
  {
    id: 'e_c2',
    title: 'Masakan Nusantara',
    category: 'Keterampilan',
    instructor: 'Chef Ahmad',
    instructorTitle: 'Expert Kuliner Bumbu',
    rating: 4.9,
    reviewCount: 215,
    price: 75000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWmCIzICIvHmIBmyzThrpyBeX5AWLN0kFRLFDD0rCgbxhr_Jo4ltWrr3WCblm8jlHTOR0ptZFmJAhAC21B0d0bEqFhQkMyEWsQgJlhoLMz2wshveFrv24CNLascvq3NWZjcXXnLAnHdtm55CaoHcgM6JhnpUiHhnHgW5qGAZWlJkBaEPInnwWjDVcy4Mnxj1m8qu0ux5XZvjRWEut6Kmp7Bs0DdHRwf3DV3xXiHY88YxgorsGNqb8MlLHPtQHIRrfD6b0-_GYdEGIz',
    isPopular: true,
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'd1',
    name: 'dr. Anisa Putri',
    title: 'dr. Anisa Putri',
    specialty: 'Spesialis Umum',
    location: 'Desa Makmur',
    availability: '08:00 - 12:00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB34YNghxfRU6YGL1X5-Yk5Z9RvtOlCKD9fCw5xsKf99tSktgy2oPeDf-y1blOpbhkt2gUZSsKKgNm2MwGRk0zl46VX6HelG3VY4FPPOkeeoeuReuJnIiMx-f5cFgjYn492Jbc_karT23pj7IDg0MBYDrkvpVCWlUjPX9GgbKtxqZxbhZ-WUgPEYqKlkNqpOgIb71kokzPtfxr4CS2HC1GXJQWMVNo8pBOMgSGmQdHlXfVBHvWat9QxH-2Wgw0VAZ2O9GA-ZyFr4iow',
    verified: true,
  }
];

export const CLINICS: Clinic[] = [
  {
    id: 'cl1',
    name: 'Klinik Medika Nusantara',
    address: 'Jl. Merdeka No. 45',
    distance: '1.2 km',
    rating: 4.8,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHKg7K0NKNxidYQ0FhxT4HzXRPnXiQRuVCMQqc7aX06764T51WxqoH-C22TB-Kyc8GeA-1mdD8FGkf3y-OQbFz9_JS6VOmVzlpEW3CCfpptRQPBzTkvqTxBJwlI3eyh_G8etznz4vlTWgMgD8vqVXk-timfGaWKnrgB-LqfWcX1NzTD4MHs0inRKvZVklejkNjFymqaQBmEgjwCBwOhsuzrTZJywQGFzQ3jbn0mxEZIvhLr2u-MMDEZMMqwXSUX0XILFDItYSEA7Fj',
    bpjs: true,
    pharmacy24: true,
  }
];
