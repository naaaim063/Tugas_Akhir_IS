'use client';

import React from 'react';
import { ArrowUpRight, Cpu, MessageCircle, ShieldCheck, Warehouse } from 'lucide-react';
import { TOTAL_WAREHOUSE_CAPACITY } from '../data/mockWarehouse';
import { useWarehouse } from '../context/warehousecontext';

export default function HomeView() {
  const { totalOccupied, occupancyPct, navigateTo, userRole, openLoginModal } = useWarehouse();

  const handleAdminAction = () => {
    if (userRole === 'admin') {
      navigateTo('admin');
    } else {
      openLoginModal();
    }
  };

  return (
    <section className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            <span className="font-mono-tech text-[11px] font-semibold text-[#2563EB] uppercase tracking-wider">
              SISTEM INFORMASI &amp; INVENTARIS GUDANG TERPADU
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#09142B] leading-[1.06]">
            Kelola arus{' '}
            <span className="font-serif-accent italic font-normal text-[#2563EB] text-5xl sm:text-6xl lg:text-[4.35rem]">
              gudang
            </span>{' '}
            dengan transparansi penuh.
          </h1>

          <p className="text-base sm:text-lg text-[#0F2147]/80 max-w-2xl leading-relaxed">
            <strong>ARCVAULT</strong> adalah platform manajemen dan etalase operasional gudang modern yang dirancang
            untuk memantau ketersediaan stok, mencatat barang masuk secara real-time, serta mengukur kapasitas ruang
            penyimpanan di setiap zona rak secara akurat.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              onClick={() => navigateTo('products')}
              className="px-6 py-3.5 rounded-xl bg-[#09142B] hover:bg-[#0F2147] text-white font-display font-semibold text-sm tracking-wide transition-all offset-cobalt-shadow flex items-center gap-2.5"
            >
              <span>Lihat Isi Gudang (Our Product)</span>
              <ArrowUpRight className="w-4 h-4 text-[#60A5FA]" />
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-[#EEF4FF] text-[#09142B] border border-blue-200 font-medium text-sm transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#2563EB]" />
              <span>Hubungi Kami</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4">
            <div className="bg-white border border-blue-100 rounded-2xl p-4">
              <div className="font-mono-tech text-[11px] text-[#2563EB] uppercase">Total Kapasitas</div>
              <div className="font-display text-2xl font-bold text-[#09142B] mt-1">
                {TOTAL_WAREHOUSE_CAPACITY.toLocaleString('id-ID')} PLT
              </div>
              <div className="text-xs text-[#0F2147]/70 mt-0.5">3 zona penyimpanan aktif</div>
            </div>
            <div className="bg-[#09142B] text-white rounded-2xl p-4 sm:-translate-y-2">
              <div className="font-mono-tech text-[11px] text-[#60A5FA] uppercase">Terisi Saat Ini</div>
              <div className="font-display text-2xl font-bold mt-1">
                {totalOccupied.toLocaleString('id-ID')} PLT
              </div>
              <div className="text-xs text-blue-200/80 mt-0.5">{occupancyPct}% kapasitas terpakai</div>
            </div>
            <div className="bg-white border border-blue-100 rounded-2xl p-4">
              <div className="font-mono-tech text-[11px] text-[#2563EB] uppercase">Akses Fleksibel</div>
              <div className="font-display text-2xl font-bold text-[#09142B] mt-1">Publik &amp; Admin</div>
              <div className="text-xs text-[#0F2147]/70 mt-0.5">Tanpa login untuk melihat stok</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="bg-[#09142B] bg-blueprint-dark rounded-3xl p-4 sm:p-5 offset-cobalt-shadow relative">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="font-mono-tech text-[11px] text-blue-300 tracking-wider uppercase">
                FIG 01 // ARSITEKTUR GUDANG
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-white bg-blue-600/40 border border-blue-400/30 px-2.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                TERKONEKSI
              </span>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white border border-blue-400/30">
              <img
                src="/images/warehouse-hero.jpg"
                alt="Ilustrasi isometrik gudang pintar"
                className="w-full h-auto object-cover block"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-6 bg-white border border-blue-200 rounded-2xl p-3.5 shadow-xl flex items-center gap-3.5 max-w-xs">
              <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#2563EB] flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#2563EB] uppercase font-semibold">
                  Sinkronisasi Otomatis
                </div>
                <div className="font-display font-bold text-sm text-[#09142B]">
                  Stok, Barang Masuk &amp; Kapasitas
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
        <div className="lg:col-span-5 bg-[#09142B] bg-blueprint-dark text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#60A5FA]">
              Tentang Platform Ini
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
              Mengapa website gudang ini dibangun?
            </h2>
            <p className="text-sm text-blue-100/80 leading-relaxed">
              Website ini memisahkan pengalaman <strong>pengunjung umum</strong> dan{' '}
              <strong>pengelola gudang (Admin)</strong> secara rapi. Pengunjung maupun mitra dapat langsung memantau
              apa saja yang tersimpan di gudang tanpa harus login, sementara Admin memiliki panel khusus untuk
              memperbarui stok secara instan.
            </p>
          </div>
          <div className="mt-6 pt-5 border-t border-white/10 text-xs font-mono-tech text-blue-300">
            ZONA: COLD-CHAIN · HIGH-BAY · CROSS-DOCK
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-white rounded-3xl p-6 arch-card flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#2563EB] flex items-center justify-center mb-4">
                <Warehouse className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#09142B]">Inventaris &amp; Kapasitas</h3>
              <p className="text-xs text-[#0F2147]/75 mt-2 leading-relaxed">
                Halaman <strong>Our Product</strong> menampilkan seluruh jenis barang di gudang, riwayat barang masuk,
                serta sisa kapasitas ruang penyimpanan secara langsung.
              </p>
            </div>
            <button
              onClick={() => navigateTo('products')}
              className="mt-4 font-mono-tech text-xs font-semibold text-[#2563EB] flex items-center gap-1 hover:underline"
            >
              <span>Buka Our Product</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 arch-card flex flex-col justify-between sm:translate-y-3">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#09142B] text-white flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5 text-[#60A5FA]" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#09142B]">Kontrol Admin Real-Time</h3>
              <p className="text-xs text-[#0F2147]/75 mt-2 leading-relaxed">
                Masuk sebagai <strong>Admin</strong> melalui tombol Login di menu atas untuk menambah atau mengurangi
                barang. Grafik barang masuk dan kapasitas terisi akan otomatis ikut berubah.
              </p>
            </div>
            <button
              onClick={handleAdminAction}
              className="mt-4 font-mono-tech text-xs font-semibold text-[#09142B] flex items-center gap-1 hover:underline"
            >
              <span>{userRole === 'admin' ? 'Buka Panel Admin' : 'Login Sebagai Admin'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}