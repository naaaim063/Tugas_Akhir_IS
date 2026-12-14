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
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#1E1E22] border border-zinc-700">
            <span className="w-2 h-2 rounded-full bg-[#F97316]" />
            <span className="font-mono-tech text-[11px] font-semibold text-orange-400 uppercase tracking-wider">
              SISTEM INFORMASI &amp; INVENTARIS GUDANG TERPADU
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
            Kelola arus{' '}
            <span className="font-serif-accent italic font-normal text-[#F97316] text-5xl sm:text-6xl lg:text-[4.35rem]">
              gudang
            </span>{' '}
            dengan transparansi penuh.
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
            <strong className="text-white">ARCVAULT</strong> adalah platform manajemen dan etalase operasional gudang modern yang dirancang
            untuk memantau ketersediaan stok, mencatat barang masuk secara real-time, serta mengukur kapasitas ruang
            penyimpanan di setiap zona rak secara cepat dan akurat.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              onClick={() => navigateTo('products')}
              className="px-6 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-display font-semibold text-sm tracking-wide transition-all offset-orange-shadow flex items-center gap-2.5"
            >
              <span>Lihat Isi Gudang (Our Product)</span>
              <ArrowUpRight className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className="px-6 py-3.5 rounded-xl bg-[#1F1F23] hover:bg-[#27272A] text-white border border-zinc-700 font-medium text-sm transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#F97316]" />
              <span>Hubungi Kami</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4">
            <div className="bg-white text-[#111111] border border-zinc-200 rounded-2xl p-4">
              <div className="font-mono-tech text-[11px] text-[#EA580C] uppercase font-bold">Total Kapasitas</div>
              <div className="font-display text-2xl font-bold text-[#111111] mt-1">
                {TOTAL_WAREHOUSE_CAPACITY.toLocaleString('id-ID')} PLT
              </div>
              <div className="text-xs text-zinc-600 mt-0.5">3 zona penyimpanan aktif</div>
            </div>
            <div className="bg-[#0B0B0D] text-white rounded-2xl p-4 sm:-translate-y-2 border border-zinc-800">
              <div className="font-mono-tech text-[11px] text-[#F97316] uppercase font-bold">Terisi Saat Ini</div>
              <div className="font-display text-2xl font-bold mt-1 text-white">
                {totalOccupied.toLocaleString('id-ID')} PLT
              </div>
              <div className="text-xs text-zinc-400 mt-0.5">{occupancyPct}% kapasitas terpakai</div>
            </div>
            <div className="bg-white text-[#111111] border border-zinc-200 rounded-2xl p-4">
              <div className="font-mono-tech text-[11px] text-[#EA580C] uppercase font-bold">Akses Fleksibel</div>
              <div className="font-display text-2xl font-bold text-[#111111] mt-1">Publik &amp; Admin</div>
              <div className="text-xs text-zinc-600 mt-0.5">Tanpa login untuk melihat stok</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="bg-[#1C1C20] bg-blueprint-dark rounded-3xl p-4 sm:p-5 offset-orange-shadow relative border border-zinc-800">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="font-mono-tech text-[11px] text-zinc-300 tracking-wider uppercase font-semibold">
                FIG 01 // ARSITEKTUR GUDANG
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-white bg-[#EA580C]/20 border border-[#F97316]/40 px-2.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                TERKONEKSI
              </span>
            </div>

            {/* Ilustrasi Isometrik Gudang Detail */}
            <div className="rounded-2xl overflow-hidden bg-[#101013] border border-zinc-800 p-2 sm:p-3">
              <svg
                viewBox="0 0 520 420"
                className="w-full h-auto block"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Pola Grid Blueprint Lantai */}
                  <pattern id="isoGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#F97316" strokeWidth="0.5" strokeOpacity="0.16" />
                  </pattern>
                  {/* Gradien Dinding & Lantai */}
                  <linearGradient id="wallLeft" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#26262C" />
                    <stop offset="100%" stopColor="#16161A" />
                  </linearGradient>
                  <linearGradient id="wallRight" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1E1E24" />
                    <stop offset="100%" stopColor="#121215" />
                  </linearGradient>
                  <linearGradient id="floorGrad" x1="0.5" y1="0" x2="0.5" y2="1">
                    <stop offset="0%" stopColor="#18181D" />
                    <stop offset="100%" stopColor="#0E0E11" />
                  </linearGradient>
                  {/* Gradien Kotak Kargo Oranye */}
                  <linearGradient id="boxTop" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FDBA74" />
                    <stop offset="100%" stopColor="#F97316" />
                  </linearGradient>
                  <linearGradient id="boxLeft" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#EA580C" />
                    <stop offset="100%" stopColor="#C2410C" />
                  </linearGradient>
                  <linearGradient id="boxRight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#9A3412" />
                    <stop offset="100%" stopColor="#7C2D12" />
                  </linearGradient>
                </defs>

                {/* Latar Grid Halus */}
                <rect width="520" height="420" fill="url(#isoGrid)" />

                {/* Lantai Utama Gudang Isometrik */}
                <polygon
                  points="260,145 480,255 260,375 40,255"
                  fill="url(#floorGrad)"
                  stroke="#F97316"
                  strokeWidth="1.5"
                  strokeOpacity="0.55"
                />

                {/* Garis Jalur Lantai */}
                <line x1="150" y1="200" x2="370" y2="315" stroke="#F97316" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.35" />
                <line x1="370" y1="200" x2="150" y2="315" stroke="#F97316" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.35" />

                {/* Dinding Kiri Gudang */}
                <polygon
                  points="40,115 260,15 260,145 40,255"
                  fill="url(#wallLeft)"
                  stroke="#F97316"
                  strokeWidth="1.6"
                />
                {/* Ketebalan Atap Dinding Kiri */}
                <polygon
                  points="32,111 260,8 260,15 40,115"
                  fill="#EA580C"
                  fillOpacity="0.8"
                />

                {/* Dinding Kanan Gudang */}
                <polygon
                  points="260,15 480,115 480,255 260,145"
                  fill="url(#wallRight)"
                  stroke="#F97316"
                  strokeWidth="1.6"
                />
                {/* Ketebalan Atap Dinding Kanan */}
                <polygon
                  points="260,8 488,111 480,115 260,15"
                  fill="#C2410C"
                  fillOpacity="0.8"
                />

                {/* Garis Sudut Pertemuan Dinding */}
                <line x1="260" y1="15" x2="260" y2="145" stroke="#FB923C" strokeWidth="1.8" />

                {/* Jendela / Ventilasi Atas Dinding Kiri */}
                <g stroke="#F97316" strokeWidth="1.1" fill="#121215">
                  <polygon points="75,112 115,94 115,112 75,130" />
                  <polygon points="130,87 170,69 170,87 130,105" />
                  <polygon points="185,62 225,44 225,62 185,80" />
                </g>

                {/* Pintu Loading Dock Besar di Dinding Kiri Bawah */}
                <g>
                  <polygon points="75,165 155,127 155,198 75,237" fill="#0B0B0D" stroke="#FB923C" strokeWidth="1.5" />
                  {/* Garis Rolling Door */}
                  <line x1="75" y1="179" x2="155" y2="141" stroke="#F97316" strokeWidth="0.9" strokeOpacity="0.6" />
                  <line x1="75" y1="193" x2="155" y2="155" stroke="#F97316" strokeWidth="0.9" strokeOpacity="0.6" />
                  <line x1="75" y1="207" x2="155" y2="169" stroke="#F97316" strokeWidth="0.9" strokeOpacity="0.6" />
                  <line x1="75" y1="221" x2="155" y2="183" stroke="#F97316" strokeWidth="0.9" strokeOpacity="0.6" />
                  {/* Kanopi Loading Dock */}
                  <polygon points="68,162 162,118 174,124 80,168" fill="#EA580C" />
                </g>

                {/* RAK HIGH-BAY ZONA B (Dinding Kanan Belakang - 3 Tingkat) */}
                <g>
                  <line x1="280" y1="55" x2="280" y2="152" stroke="#FB923C" strokeWidth="1.8" />
                  <line x1="345" y1="85" x2="345" y2="184" stroke="#FB923C" strokeWidth="1.8" />
                  <line x1="410" y1="115" x2="410" y2="216" stroke="#FB923C" strokeWidth="1.8" />
                  <line x1="455" y1="136" x2="455" y2="238" stroke="#FB923C" strokeWidth="1.8" />

                  <line x1="265" y1="63" x2="265" y2="160" stroke="#EA580C" strokeWidth="1.4" />
                  <line x1="330" y1="93" x2="330" y2="192" stroke="#EA580C" strokeWidth="1.4" />
                  <line x1="395" y1="123" x2="395" y2="224" stroke="#EA580C" strokeWidth="1.4" />
                  <line x1="440" y1="144" x2="440" y2="246" stroke="#EA580C" strokeWidth="1.4" />

                  <polygon points="265,92 280,84 455,165 440,173" fill="#27272A" stroke="#F97316" strokeWidth="1.2" />
                  <polygon points="265,126 280,118 455,199 440,207" fill="#27272A" stroke="#F97316" strokeWidth="1.2" />
                  <polygon points="265,160 280,152 455,233 440,241" fill="#27272A" stroke="#F97316" strokeWidth="1.2" />

                  {[
                    [275, 72], [302, 84], [340, 102], [368, 115], [405, 132],
                    [275, 106], [305, 120], [340, 136], [372, 151], [406, 166],
                    [275, 140], [304, 153], [342, 171], [372, 185], [405, 200]
                  ].map(([x, y], idx) => (
                    <g key={`rack-r-${idx}`}>
                      <polygon points={`${x},${y} ${x + 14},${y - 7} ${x + 28},${y} ${x + 14},${y + 7}`} fill="url(#boxTop)" />
                      <polygon points={`${x},${y} ${x + 14},${y + 7} ${x + 14},${y + 20} ${x},${y + 13}`} fill="url(#boxLeft)" />
                      <polygon points={`${x + 28},${y} ${x + 14},${y + 7} ${x + 14},${y + 20} ${x + 28},${y + 13}`} fill="url(#boxRight)" />
                    </g>
                  ))}
                </g>

                {/* RAK ZONA A (Dinding Kiri Belakang - 3 Tingkat) */}
                <g>
                  <line x1="175" y1="88" x2="175" y2="184" stroke="#FB923C" strokeWidth="1.7" />
                  <line x1="215" y1="70" x2="215" y2="166" stroke="#FB923C" strokeWidth="1.7" />
                  <line x1="252" y1="53" x2="252" y2="149" stroke="#FB923C" strokeWidth="1.7" />

                  <line x1="188" y1="95" x2="188" y2="191" stroke="#EA580C" strokeWidth="1.4" />
                  <line x1="228" y1="77" x2="228" y2="173" stroke="#EA580C" strokeWidth="1.4" />
                  <line x1="264" y1="60" x2="264" y2="156" stroke="#EA580C" strokeWidth="1.4" />

                  <polygon points="175,118 252,83 264,89 188,125" fill="#27272A" stroke="#F97316" strokeWidth="1.2" />
                  <polygon points="175,151 252,116 264,122 188,158" fill="#27272A" stroke="#F97316" strokeWidth="1.2" />
                  <polygon points="175,184 252,149 264,155 188,191" fill="#27272A" stroke="#F97316" strokeWidth="1.2" />

                  {[
                    [184, 102], [218, 86],
                    [184, 135], [218, 119],
                    [184, 168], [218, 152]
                  ].map(([x, y], idx) => (
                    <g key={`rack-l-${idx}`}>
                      <polygon points={`${x},${y} ${x + 14},${y - 7} ${x + 28},${y} ${x + 14},${y + 7}`} fill="url(#boxTop)" />
                      <polygon points={`${x},${y} ${x + 14},${y + 7} ${x + 14},${y + 19} ${x},${y + 12}`} fill="url(#boxLeft)" />
                      <polygon points={`${x + 28},${y} ${x + 14},${y + 7} ${x + 14},${y + 19} ${x + 28},${y + 12}`} fill="url(#boxRight)" />
                    </g>
                  ))}
                </g>

                {/* RAK TENGAH (ISLAND RACKING) */}
                <g>
                  <line x1="215" y1="168" x2="215" y2="255" stroke="#FB923C" strokeWidth="1.7" />
                  <line x1="275" y1="196" x2="275" y2="283" stroke="#FB923C" strokeWidth="1.7" />
                  <line x1="335" y1="224" x2="335" y2="311" stroke="#FB923C" strokeWidth="1.7" />

                  <line x1="200" y1="176" x2="200" y2="263" stroke="#EA580C" strokeWidth="1.4" />
                  <line x1="260" y1="204" x2="260" y2="291" stroke="#EA580C" strokeWidth="1.4" />
                  <line x1="320" y1="232" x2="320" y2="319" stroke="#EA580C" strokeWidth="1.4" />

                  <polygon points="200,204 215,196 335,252 320,260" fill="#27272A" stroke="#F97316" strokeWidth="1.2" />
                  <polygon points="200,235 215,227 335,283 320,291" fill="#27272A" stroke="#F97316" strokeWidth="1.2" />

                  {[
                    [210, 184], [242, 199], [274, 214], [302, 227],
                    [210, 215], [242, 230], [274, 245], [302, 258]
                  ].map(([x, y], idx) => (
                    <g key={`rack-mid-${idx}`}>
                      <polygon points={`${x},${y} ${x + 13},${y - 6} ${x + 26},${y} ${x + 13},${y + 6}`} fill="url(#boxTop)" />
                      <polygon points={`${x},${y} ${x + 13},${y + 6} ${x + 13},${y + 18} ${x},${y + 12}`} fill="url(#boxLeft)" />
                      <polygon points={`${x + 26},${y} ${x + 13},${y + 6} ${x + 13},${y + 18} ${x + 26},${y + 12}`} fill="url(#boxRight)" />
                    </g>
                  ))}
                </g>

                {/* TUMPUKAN PALET & KARGO DI AREA CROSS-DOCK DEPAN */}
                <g>
                  <polygon points="118,266 156,247 194,266 156,285" fill="#3F3F46" stroke="#F97316" strokeWidth="1" />
                  <polygon points="130,242 156,229 182,242 156,255" fill="url(#boxTop)" />
                  <polygon points="130,242 156,255 156,277 130,264" fill="url(#boxLeft)" />
                  <polygon points="182,242 156,255 156,277 182,264" fill="url(#boxRight)" />
                  <polygon points="138,221 156,212 174,221 156,230" fill="url(#boxTop)" />
                  <polygon points="138,221 156,230 156,245 138,236" fill="url(#boxLeft)" />
                  <polygon points="174,221 156,230 156,245 174,236" fill="url(#boxRight)" />
                </g>

                <g>
                  <polygon points="215,314 256,294 297,314 256,334" fill="#3F3F46" stroke="#F97316" strokeWidth="1" />
                  <polygon points="228,288 256,274 284,288 256,302" fill="url(#boxTop)" />
                  <polygon points="228,288 256,302 256,325 228,311" fill="url(#boxLeft)" />
                  <polygon points="284,288 256,302 256,325 284,311" fill="url(#boxRight)" />
                </g>

                {/* Titik Telemetri & Indikator Sensor IoT Aktif */}
                <g>
                  <circle cx="156" cy="212" r="4" fill="#FDBA74" />
                  <circle cx="156" cy="212" r="8" stroke="#F97316" strokeWidth="1" strokeOpacity="0.6" />

                  <circle cx="256" cy="274" r="4" fill="#FDBA74" />
                  <circle cx="256" cy="274" r="8" stroke="#F97316" strokeWidth="1" strokeOpacity="0.6" />

                  <circle cx="345" cy="85" r="4" fill="#FDBA74" />
                  <circle cx="345" cy="85" r="8" stroke="#F97316" strokeWidth="1" strokeOpacity="0.6" />

                  <path
                    d="M156 212 L210 185 M256 274 L275 245 M345 85 L260 45"
                    stroke="#FDBA74"
                    strokeWidth="1.1"
                    strokeDasharray="3 3"
                  />
                </g>

                {/* Label Teknis Sudut */}
                <text x="52" y="388" fill="#A1A1AA" fontFamily="monospace" fontSize="10" letterSpacing="1.5">
                  ZONE A // HIGH-BAY &amp; CROSS-DOCK TELEMETRY
                </text>
                <text x="395" y="388" fill="#F97316" fontFamily="monospace" fontSize="10" fontWeight="bold">
                  LIVE SYNC ●
                </text>
              </svg>
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-6 bg-white border border-zinc-200 rounded-2xl p-3.5 shadow-xl flex items-center gap-3.5 max-w-xs">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#EA580C] flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#EA580C] uppercase font-semibold">
                  Sinkronisasi Otomatis
                </div>
                <div className="font-display font-bold text-sm text-[#111111]">
                  Stok, Barang Masuk &amp; Kapasitas
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
        <div className="lg:col-span-5 bg-[#1C1C20] bg-blueprint-dark text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-zinc-800">
          <div className="space-y-3">
            <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#F97316] font-bold">
              Tentang Platform Ini
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
              Mengapa website gudang ini dibangun?
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Website ini memisahkan pengalaman <strong className="text-white">pengunjung umum</strong> dan{' '}
              <strong className="text-white">pengelola gudang (Admin)</strong> secara rapi. Pengunjung maupun mitra dapat langsung memantau
              apa saja yang tersimpan di gudang tanpa harus login, sementara Admin memiliki panel khusus untuk
              memperbarui stok secara instan.
            </p>
          </div>
          <div className="mt-6 pt-5 border-t border-zinc-800 text-xs font-mono-tech text-zinc-400">
            ZONA: COLD-CHAIN · HIGH-BAY · CROSS-DOCK
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-white rounded-3xl p-6 arch-card flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#EA580C] flex items-center justify-center mb-4">
                <Warehouse className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#111111]">Inventaris &amp; Kapasitas</h3>
              <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                Halaman <strong>Our Product</strong> menampilkan seluruh jenis barang di gudang, riwayat barang masuk,
                serta sisa kapasitas ruang penyimpanan secara langsung.
              </p>
            </div>
            <button
              onClick={() => navigateTo('products')}
              className="mt-4 font-mono-tech text-xs font-semibold text-[#EA580C] flex items-center gap-1 hover:underline"
            >
              <span>Buka Our Product</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 arch-card flex flex-col justify-between sm:translate-y-3">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#141414] text-[#F97316] flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5 text-[#F97316]" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#111111]">Kontrol Admin Real-Time</h3>
              <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                Masuk sebagai <strong>Admin</strong> melalui tombol Login di menu atas untuk menambah atau mengurangi
                barang. Grafik barang masuk dan kapasitas terisi akan otomatis ikut berubah.
              </p>
            </div>
            <button
              onClick={handleAdminAction}
              className="mt-4 font-mono-tech text-xs font-semibold text-[#111111] flex items-center gap-1 hover:underline"
            >
              <span>{userRole === 'admin' ? 'Buka Panel Admin' : 'Login Sebagai Admin'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#EA580C]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}