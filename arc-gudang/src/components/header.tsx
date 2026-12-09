'use client';

import React, { useState } from 'react';
import { LogIn, LogOut, Menu, ShieldCheck, User, X } from 'lucide-react';
import { useWarehouse } from '../context/warehousecontext';
import { PageRoute } from '../types/warehouse';

export default function Header() {
  const { currentPage, navigateTo, userRole, userName, openLoginModal, logoutUser, items } = useWarehouse();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navTabs: Array<{ id: PageRoute; label: string; code: string }> = [
    { id: 'home', label: 'Home', code: '01' },
    { id: 'products', label: 'Our Product', code: '02' },
    { id: 'contact', label: 'Contact Us', code: '03' }
  ];

  const handleSelectMenu = (page: PageRoute) => {
    navigateTo(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#141414]/95 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          <button onClick={() => handleSelectMenu('home')} className="flex items-center gap-3 text-left group">
            <div className="w-10 h-10 rounded-xl bg-[#0B0B0D] border border-zinc-700 flex items-center justify-center text-white transition-transform group-hover:-translate-y-0.5">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 9l9-6 9 6v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z" stroke="#F97316" />
                <path d="M9 21V12h6v9" stroke="#FFFFFF" />
                <path d="M7 9h10" stroke="#EA580C" strokeWidth="2" />
              </svg>
            </div>
            <div>
              <div className="font-display font-bold text-lg tracking-tight text-white leading-none">
                ARCVAULT<span className="text-[#F97316]">.</span>
              </div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-zinc-400 mt-1">
                Smart Warehouse System
              </div>
            </div>
          </button>

          <nav className="hidden md:flex items-center bg-[#1F1F23] border border-zinc-800 rounded-full p-1">
            {navTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleSelectMenu(tab.id)}
                className={`px-4 lg:px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                  currentPage === tab.id ? 'bg-[#EA580C] text-white shadow-sm' : 'text-zinc-300 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                {tab.id === 'products' && (
                  <span
                    className={`font-mono-tech text-[10px] px-1.5 py-0.5 rounded-full ${
                      currentPage === 'products' ? 'bg-[#141414] text-white' : 'bg-zinc-800 text-orange-400'
                    }`}
                  >
                    {items.length}
                  </span>
                )}
              </button>
            ))}

            {userRole === 'admin' && (
              <button
                onClick={() => handleSelectMenu('admin')}
                className={`px-4 lg:px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                  currentPage === 'admin' ? 'bg-[#EA580C] text-white shadow-sm' : 'text-orange-400 hover:bg-zinc-800'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Panel</span>
              </button>
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {userRole === 'guest' ? (
              <div className="flex items-center gap-2">
                <span className="hidden lg:inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-zinc-300 bg-[#1F1F23] border border-zinc-800 px-3 py-1.5 rounded-xl">
                  <User className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>Akses Publik</span>
                </span>
                <button
                  onClick={openLoginModal}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-display font-semibold text-xs sm:text-sm transition-all shadow-sm"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-2 bg-[#1F1F23] border border-zinc-700 rounded-xl px-3 py-1.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      userRole === 'admin' ? 'bg-[#F97316] animate-pulse' : 'bg-emerald-400'
                    }`}
                  />
                  <span className="font-mono-tech text-xs font-semibold text-white">{userName}</span>
                  <span className="font-mono-tech text-[10px] uppercase px-1.5 py-0.5 rounded bg-zinc-800 text-orange-400">
                    {userRole}
                  </span>
                </div>
                <button
                  onClick={logoutUser}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1F1F23] border border-zinc-700 hover:bg-zinc-800 text-white text-xs font-semibold transition-all"
                >
                  <LogOut className="w-4 h-4 text-[#F97316]" />
                  <span className="hidden sm:inline">Keluar</span>
                </button>
              </div>
            )}

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-xl border border-zinc-700 bg-[#1F1F23] text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-zinc-800 flex flex-col gap-2">
            {navTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleSelectMenu(tab.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${
                  currentPage === tab.id ? 'bg-[#EA580C] text-white' : 'bg-[#1F1F23] text-zinc-200'
                }`}
              >
                <span>{tab.label}</span>
                <span className="font-mono-tech text-xs opacity-75">{tab.code}</span>
              </button>
            ))}
            {userRole === 'admin' && (
              <button
                onClick={() => handleSelectMenu('admin')}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${
                  currentPage === 'admin' ? 'bg-[#EA580C] text-white' : 'bg-[#1F1F23] text-orange-400'
                }`}
              >
                <span>Admin Panel</span>
                <ShieldCheck className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}