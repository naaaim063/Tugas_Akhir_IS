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
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          <button onClick={() => handleSelectMenu('home')} className="flex items-center gap-3 text-left group">
            <div className="w-10 h-10 rounded-xl bg-[#09142B] flex items-center justify-center text-white transition-transform group-hover:-translate-y-0.5">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 9l9-6 9 6v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z" stroke="#60A5FA" />
                <path d="M9 21V12h6v9" stroke="#FFFFFF" />
                <path d="M7 9h10" stroke="#2563EB" strokeWidth="2" />
              </svg>
            </div>
            <div>
              <div className="font-display font-bold text-lg tracking-tight text-[#09142B] leading-none">
                ARCVAULT<span className="text-[#2563EB]">.</span>
              </div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#1D4ED8] mt-1">
                Smart Warehouse System
              </div>
            </div>
          </button>

          <nav className="hidden md:flex items-center bg-[#EEF4FF] border border-blue-100 rounded-full p-1">
            {navTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleSelectMenu(tab.id)}
                className={`px-4 lg:px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                  currentPage === tab.id ? 'bg-[#09142B] text-white shadow-sm' : 'text-[#0F2147] hover:text-[#2563EB]'
                }`}
              >
                <span>{tab.label}</span>
                {tab.id === 'products' && (
                  <span
                    className={`font-mono-tech text-[10px] px-1.5 py-0.5 rounded-full ${
                      currentPage === 'products' ? 'bg-[#2563EB] text-white' : 'bg-blue-100 text-[#1D4ED8]'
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
                  currentPage === 'admin' ? 'bg-[#2563EB] text-white shadow-sm' : 'text-[#1D4ED8] hover:bg-blue-100'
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
                <span className="hidden lg:inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#0F2147]/70 bg-white border border-blue-100 px-3 py-1.5 rounded-xl">
                  <User className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Akses Publik</span>
                </span>
                <button
                  onClick={openLoginModal}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#09142B] hover:bg-[#2563EB] text-white font-display font-semibold text-xs sm:text-sm transition-all shadow-sm"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-2 bg-white border border-blue-200 rounded-xl px-3 py-1.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      userRole === 'admin' ? 'bg-[#2563EB] animate-pulse' : 'bg-emerald-500'
                    }`}
                  />
                  <span className="font-mono-tech text-xs font-semibold text-[#09142B]">{userName}</span>
                  <span className="font-mono-tech text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#EEF4FF] text-[#2563EB]">
                    {userRole}
                  </span>
                </div>
                <button
                  onClick={logoutUser}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-blue-200 hover:bg-[#EEF4FF] text-[#09142B] text-xs font-semibold transition-all"
                >
                  <LogOut className="w-4 h-4 text-[#2563EB]" />
                  <span className="hidden sm:inline">Keluar</span>
                </button>
              </div>
            )}

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-xl border border-blue-200 bg-white text-[#09142B]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-blue-100 flex flex-col gap-2">
            {navTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleSelectMenu(tab.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${
                  currentPage === tab.id ? 'bg-[#09142B] text-white' : 'bg-[#EEF4FF] text-[#09142B]'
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
                  currentPage === 'admin' ? 'bg-[#2563EB] text-white' : 'bg-blue-100 text-[#1D4ED8]'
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