'use client';

import React from 'react';
import { WarehouseProvider, useWarehouse } from '../src/context/warehousecontext';
import Header from '../src/components/header';
import Footer from '../src/components/footer';
import HomeView from '../src/components/homeview';
import ProductsView from '../src/components/productview';
import ContactView from '../src/components/contactview';
import AdminView from '../src/components/adminview';
import LoginModal from '../src/components/Login';
import NotificationModal from '../src/components/notification';

function WarehouseContent() {
  const { currentPage } = useWarehouse();

  return (
    <div
      suppressHydrationWarning
      className="min-h-screen flex flex-col bg-[#141414] text-white font-sans-ui bg-blueprint antialiased"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-sans-ui { font-family: 'Plus Jakarta Sans', sans-serif; }
        .font-mono-tech { font-family: 'JetBrains Mono', monospace; }
        .font-serif-accent { font-family: 'Instrument Serif', serif; }

        .bg-blueprint {
          background-color: #141414;
          background-image:
            linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
          background-size: 36px 36px;
        }
        .bg-blueprint-dark {
          background-color: #1A1A1E;
          background-image:
            linear-gradient(to right, rgba(249, 115, 22, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(249, 115, 22, 0.08) 1px, transparent 1px);
          background-size: 28px 28px;
        }
        .arch-card {
          position: relative;
          background-color: #FFFFFF;
          color: #111111;
          border: 1px solid #E4E4E7;
          box-shadow: 0 12px 30px -12px rgba(0, 0, 0, 0.5);
        }
        .arch-card::before, .arch-card::after {
          content: '+';
          position: absolute;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: #EA580C;
          line-height: 1;
          pointer-events: none;
        }
        .arch-card::before { top: 8px; left: 10px; }
        .arch-card::after { bottom: 8px; right: 10px; }
        .offset-orange-shadow {
          box-shadow: 8px 8px 0px #EA580C;
        }
      `}</style>

      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {currentPage === 'home' && <HomeView />}
        {currentPage === 'products' && <ProductsView />}
        {currentPage === 'contact' && <ContactView />}
        {currentPage === 'admin' && <AdminView />}
      </main>

      <LoginModal />
      <NotificationModal />
      <Footer />
    </div>
  );
}

export default function WarehouseDashboardPage() {
  return (
    <WarehouseProvider>
      <WarehouseContent />
    </WarehouseProvider>
  );
}