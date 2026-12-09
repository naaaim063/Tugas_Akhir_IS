'use client';

import React from 'react';
import { Package } from 'lucide-react';
import { useWarehouse } from '../context/warehousecontext';

export default function Footer() {
  const { navigateTo } = useWarehouse();

  return (
    <footer className="border-t border-zinc-800 bg-[#141414]/95 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-400">
        <div className="flex items-center gap-2 font-mono-tech">
          <Package className="w-4 h-4 text-[#F97316]" />
          <span className="font-bold text-white">ARCVAULT GUDANG</span>
          <span>//</span>
          <span>Manajemen Inventaris &amp; Kapasitas Gudang</span>
        </div>
        <div className="flex items-center gap-5 font-medium text-zinc-300">
          <button onClick={() => navigateTo('home')} className="hover:text-[#F97316]">
            Home
          </button>
          <button onClick={() => navigateTo('products')} className="hover:text-[#F97316]">
            Our Product
          </button>
          <button onClick={() => navigateTo('contact')} className="hover:text-[#F97316]">
            Contact Us
          </button>
        </div>
      </div>
    </footer>
  );
}