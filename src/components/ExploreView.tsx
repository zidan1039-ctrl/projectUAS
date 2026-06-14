/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product } from '../types';

interface ExploreViewProps {
  products: Product[];
  onBuyProduct: (product: Product) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

type CategoryFilter = 'Semua' | 'Makanan' | 'Kerajinan' | 'Fashion' | 'Pertanian';

export default function ExploreView({ products, onBuyProduct, searchQuery, setSearchQuery }: ExploreViewProps) {
  const [activeCategory, setActiveRoleCategory] = useState<CategoryFilter>('Semua');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filter products by category and search query
  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeCategory === 'Semua' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.seller.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories: CategoryFilter[] = ['Semua', 'Makanan', 'Kerajinan', 'Fashion', 'Pertanian'];

  return (
    <div className="flex-grow flex flex-col overflow-y-auto pb-28 text-slate-800">
      
      {/* Header with Search */}
      <div className="bg-white px-4 pb-3 shadow-sm border-b border-gray-100 sticky top-0 z-30">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-green-700 text-[26px]">explore</span>
            <h1 className="text-base font-bold text-slate-900 leading-tight">Eksplor UMKM</h1>
          </div>
        </div>

        {/* Location & Search Combo */}
        <div className="flex items-center gap-2 bg-slate-50 border border-green-100 h-10 px-3 rounded-xl shadow-xs">
          <span className="material-symbols-outlined text-green-700 text-sm">location_on</span>
          <span className="text-[11px] font-semibold text-slate-600 truncate flex-1">Sentul City, Bogor</span>
          
          <div className="w-[1px] h-4 bg-slate-200"></div>
          
          <input
            type="text"
            className="bg-transparent border-none focus:outline-none focus:ring-0 text-[11px] text-slate-800 placeholder-slate-400 w-32"
            placeholder="Cari produk UMKM..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <span className="material-symbols-outlined text-sm text-slate-400">search</span>
        </div>
      </div>

      {/* Category Chips Scroll */}
      <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-none shrink-0 bg-white border-b border-slate-100">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveRoleCategory(cat)}
            className={`flex-none px-4 py-1.5 rounded-full text-xs font-semibold select-none transition-all ${
              activeCategory === cat
                ? 'bg-green-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="px-4 space-y-4 mt-3">
        
        {/* Spotlight Bento Card */}
        {activeCategory === 'Semua' && !searchQuery && (
          <div className="relative w-full h-36 rounded-2xl overflow-hidden shadow-xs group cursor-pointer border border-green-100 bg-green-50">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG5YBHmQvOYhu2QkLBgaxt-vUByrGMGuM6cCqCWmjlwrkYwmgKbrvCgSDCAX8iQ3rI1dNHjqLbQ790xoBUug6OvHGLyVkNB5gViB1-XJr5DGgPYqmn1LHDfxJ-Zu7G0XHhan4Qw1A_waFF4ir9NcoQ6MBfcXXp_qgaYoUGpgthKD9Ve2DD8voiTKM1BN8iYYwxNmTDiHTy5Znbmvalfovq2V3UuFZchfCu89JKCvwTtPCME2aidjI-6yYKrSy5TMfAsBs2fW4jvDxa"
              alt="Bento Spotlight Banana chips"
              className="w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-103"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-green-950/80 via-green-900/60 to-transparent flex flex-col justify-center px-4">
              <span className="bg-amber-600/90 text-white text-[9px] font-bold px-2 py-0.5 rounded-full w-fit mb-1 shadow-sm leading-none align-middle select-none">
                Spesial UMKM
              </span>
              <h2 className="text-white font-extrabold text-sm max-w-[65%] leading-snug tracking-tight">
                Diskon 50% untuk Produk Lokal Hari ini!
              </h2>
              <p className="text-green-200 text-[10px] mt-1 leading-none select-none">Beli produk terbaik di dekat Anda sekarang.</p>
            </div>
          </div>
        )}

        {/* Dynamic product Grid */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-xs text-slate-800">
              {filteredProducts.length > 0 ? 'Terpopuler di Sekitarmu' : 'Produk Tidak Ditemukan'}
            </h3>
            <span className="text-[10px] text-slate-400 font-semibold">{filteredProducts.length} Produk</span>
          </div>

          <div className="grid grid-cols-2 gap-3 pb-4">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-xl overflow-hidden shadow-xs border border-slate-100 flex flex-col hover:shadow-sm transition-shadow group cursor-pointer"
                onClick={() => setSelectedProduct(p)}
              >
                <div className="relative aspect-square bg-slate-100">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute top-2 right-2 bg-white/95 px-1.5 py-0.5 rounded-xl flex items-center gap-0.5 shadow-xs">
                    <span className="material-symbols-outlined text-[12px] text-amber-500 font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="text-[9px] font-bold text-slate-700">{p.rating}</span>
                  </div>

                  {p.isNew && (
                    <span className="absolute top-2 left-2 bg-amber-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-xs leading-none">
                      Baru
                    </span>
                  )}
                </div>

                <div className="p-2.5 flex flex-col flex-1">
                  <p className="text-[10px] text-slate-400 font-semibold mb-0.5">{p.seller}</p>
                  <h4 className="font-bold text-xs text-slate-800 line-clamp-1 group-hover:text-green-700 transition-colors leading-tight">
                    {p.name}
                  </h4>
                  <p className="font-extrabold text-xs text-green-700 mt-2 select-none">
                    Rp {p.price.toLocaleString('id-ID')}
                  </p>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onBuyProduct(p);
                    }}
                    className="mt-2.5 w-full bg-green-50 hover:bg-green-100 text-green-700 hover:text-green-800 py-1.5 rounded-xl font-bold text-[10px] active:scale-95 transition-all outline-none"
                  >
                    Beli Sekarang
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Shop Spotlight Card */}
        {activeCategory === 'Semua' && !searchQuery && (
          <section className="pb-6">
            <h3 className="font-bold text-xs text-slate-800 mb-2.5">Toko UMKM Terpercaya</h3>
            
            <div className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-xl border border-slate-200/50 hover:bg-slate-100/50 transition-colors">
              <div className="w-14 h-14 rounded-lg overflow-hidden flex-none bg-slate-100">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPdCEIicMVGUbdeL43WoEm7IUBn9Yq0roPXLMnZkQ_C6EWBrUvGjGOIsbPtc4onRqVNFeyE_luF0-AZXMO7Vx4CcfYxgG9z0YXkvgStF6x03zqsQPkRy62_WvuUMq9V11y1HIaESpt1GN-gnnFuOCRvC0Pz6R8WEC2gJB4uUm2nS2DE1usvXFh2nZbs50ZNGkApAsQMt_K6IRKLUGE-NXpa4SlFRb23U7au0mnmQxbdfTcIoIzCACUvl9f5qqCf4kO0PoVB_g2mf-M"
                  alt="Shop craft jati"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <h4 className="font-bold text-xs text-slate-800 truncate">Pusat Kerajinan Jati</h4>
                  <span className="material-symbols-outlined text-[15px] font-bold text-blue-600" style={{ fontVariationSettings: "'FILL' 1" }}>
                    verified
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">2.4km dari lokasimu • Kriya Kayu Premium</p>
                
                <div className="flex items-center gap-1.5 mt-1.5">
                  <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded text-[8px] font-bold tracking-wide">
                    TOP RATED
                  </span>
                </div>
              </div>
              
              <button className="material-symbols-outlined text-green-700 hover:bg-green-50 p-1 rounded-full shrink-0">
                chevron_right
              </button>
            </div>
          </section>
        )}

      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-100 flex items-end justify-center px-0 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-sm bg-white rounded-t-[28px] overflow-hidden shadow-2xl flex flex-col max-h-[85vh] animate-slide-up border-t border-slate-200">
            {/* Swiper/Image Header */}
            <div className="relative h-64 w-full bg-slate-100 shrink-0">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 bg-slate-900/60 p-1.5 rounded-full text-white hover:bg-slate-900/80 transition-colors flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-sm font-bold">close</span>
              </button>
              
              <span className="absolute bottom-4 left-4 bg-green-700 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md leading-none">
                {selectedProduct.category}
              </span>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] text-slate-500 font-semibold">{selectedProduct.seller} (UMKM Terakreditasi)</span>
                <h3 className="font-extrabold text-base leading-snug text-slate-800">{selectedProduct.name}</h3>
                
                <div className="flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-amber-500 text-sm font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs font-bold text-slate-700">{selectedProduct.rating}</span>
                  <span className="text-[11px] text-slate-400">({selectedProduct.reviewsCount} review pembeli)</span>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <h4 className="font-bold text-xs text-slate-800 mb-1">Deskripsi Produk</h4>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  {selectedProduct.description || 'Produk lokal kearifan lokal berkualitas tinggi di NusaHub, dijamin mutu dan kebersihannya serta diproses higienis.'}
                </p>
              </div>

              <div className="flex items-center gap-1 text-[11px] text-green-700 bg-green-50 p-2.5 rounded-xl border border-green-100 shrink-0">
                <span className="material-symbols-outlined text-sm font-bold leading-none">local_shipping</span>
                <p className="font-medium">Mendukung pengantaran instan &amp; ambil mandiri (COD RT)</p>
              </div>
            </div>

            {/* Modal Footer Buy */}
            <div className="p-4 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between shrink-0">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-semibold">Total Harga</span>
                <span className="font-extrabold text-sm text-green-700">Rp{selectedProduct.price.toLocaleString('id-ID')}</span>
              </div>
              
              <button
                onClick={() => {
                  onBuyProduct(selectedProduct);
                  setSelectedProduct(null);
                }}
                className="bg-green-700 hover:bg-green-800 text-white font-bold text-xs px-6 py-2.5 rounded-full shadow-md active:scale-95 transition-transform"
              >
                Beli Produk
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
