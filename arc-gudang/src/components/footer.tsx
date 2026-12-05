'use client';

import React from 'react';
import { Package } from 'lucide-react';
import { useWarehouse } from '../context/warehousecontext';

export default function Footer() {
  const { navigateTo } = useWarehouse();

  return (
    <footer className="border-t border-blue-100 bg-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#0F2147]/70">
        <div className="flex items-center gap-2 font-mono-tech">
          <Package className="w-4 h-4 text-[#2563EB]" />
          <span className="font-bold text-[#09142B]">ARCVAULT GUDANG</span>
          <span>//</span>
          <span>Manajemen Inventaris &amp; Kapasitas Gudang</span>
        </div>
        <div className="flex items-center gap-5 font-medium">
          <button onClick={() => navigateTo('home')} className="hover:text-[#2563EB]">
            Home
          </button>
          <button onClick={() => navigateTo('products')} className="hover:text-[#2563EB]">
            Our Product
          </button>
          <button onClick={() => navigateTo('contact')} className="hover:text-[#2563EB]">
            Contact Us
          </button>
        </div>
      </div>
    </footer>
  );
}