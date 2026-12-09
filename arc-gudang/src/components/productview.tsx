'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { PlusCircle, Search, TrendingUp } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { TOTAL_WAREHOUSE_CAPACITY } from '../data/mockWarehouse';
import { useWarehouse } from '../context/warehousecontext';
import ItemIllustration from './ItemIllustration';

export default function ProductsView() {
  const {
    items,
    inboundLogs,
    totalOccupied,
    remainingCapacity,
    occupancyPct,
    zoneStats,
    totalInboundCount,
    liveChartData,
    userRole,
    navigateTo
  } = useWarehouse();

  const [mounted, setMounted] = useState(false);
  const [itemSearch, setItemSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedZoneFilter, setSelectedZoneFilter] = useState('ALL');

  useEffect(() => {
    setMounted(true);
  }, []);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(items.map((i) => i.category)));
    return ['Semua', ...cats];
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchZone = selectedZoneFilter === 'ALL' || item.zone === selectedZoneFilter;
      const q = itemSearch.toLowerCase();
      const matchQ = !q || item.name.toLowerCase().includes(q) || item.sku.toLowerCase().includes(q);
      return matchCat && matchZone && matchQ;
    });
  }, [items, selectedCategory, selectedZoneFilter, itemSearch]);

  const toggleZoneFilter = (zoneCode: string) => {
    setSelectedZoneFilter((prev) => (prev === zoneCode ? 'ALL' : zoneCode));
  };

  return (
    <section className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-[#09142B] bg-blueprint-dark text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between offset-cobalt-shadow">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#60A5FA]">
                KAPASITAS GUDANG
              </span>
              <span className="font-mono-tech text-xs px-2.5 py-0.5 rounded-full bg-blue-600/40 border border-blue-400/30">
                {occupancyPct}% TERISI
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-4xl sm:text-5xl font-bold">
                {totalOccupied.toLocaleString('id-ID')}
              </span>
              <span className="font-mono-tech text-sm text-blue-300">
                / {TOTAL_WAREHOUSE_CAPACITY.toLocaleString('id-ID')} Palet
              </span>
            </div>
            <p className="text-xs text-blue-200/80 mt-1">
              Sisa ruang tersedia: <strong className="text-white">{remainingCapacity.toLocaleString('id-ID')} Palet</strong>
            </p>
            <div className="w-full h-3 bg-[#050D1F] rounded-full overflow-hidden mt-4 border border-white/10">
              <div className="h-full bg-[#2563EB] rounded-full transition-all duration-500" style={{ width: `${occupancyPct}%` }} />
            </div>
          </div>

          <div className="space-y-3 mt-6 pt-5 border-t border-white/10">
            <div className="font-mono-tech text-[11px] uppercase text-[#60A5FA]">Rincian Kapasitas per Zona</div>
            {zoneStats.map((z) => (
              <button
                key={z.code}
                onClick={() => toggleZoneFilter(z.code)}
                className={`w-full text-left p-3 rounded-2xl border transition-all ${
                  selectedZoneFilter === z.code
                    ? 'bg-blue-600/30 border-blue-400'
                    : 'bg-[#0F2147]/70 border-white/10 hover:border-blue-400/50'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium">
                    <span className="font-mono-tech text-blue-300 mr-2">{z.code}</span>
                    {z.name}
                  </span>
                  <span className="font-mono-tech text-blue-200">
                    {z.used} / {z.maxCap} PLT ({z.pct}%)
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[#050D1F] rounded-full overflow-hidden">
                  <div className="h-full bg-[#60A5FA] rounded-full transition-all duration-500" style={{ width: `${z.pct}%` }} />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 arch-card flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#2563EB]">
                ARUS BARANG MASUK &amp; KELUAR
              </div>
              <h2 className="font-display text-2xl font-bold text-[#09142B]">Statistik Barang Masuk Gudang</h2>
            </div>
            <div className="flex items-center gap-2 bg-[#EEF4FF] border border-blue-100 px-3.5 py-2 rounded-xl">
              <TrendingUp className="w-4 h-4 text-[#2563EB]" />
              <div className="font-mono-tech text-xs">
                <span className="text-[#0F2147]/70">Total Tercatat Masuk: </span>
                <strong className="text-[#09142B]">{totalInboundCount} PLT</strong>
              </div>
            </div>
          </div>

          <div className="relative h-64 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={liveChartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EEF4FF" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#475569', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#475569', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #D8E4FF', fontFamily: 'JetBrains Mono', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontFamily: 'JetBrains Mono', fontSize: '11px' }} />
                  <Bar dataKey="masuk" name="Barang Masuk (PLT)" fill="#2563EB" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="keluar" name="Barang Keluar (PLT)" fill="#09142B" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full rounded-2xl bg-[#EEF4FF]/50 animate-pulse" />
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-blue-100">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat ? 'bg-[#09142B] text-white' : 'bg-[#EEF4FF] text-[#0F2147] hover:bg-blue-100'
              }`}
            >
              {cat}
            </button>
          ))}
          {selectedZoneFilter !== 'ALL' && (
            <button
              onClick={() => setSelectedZoneFilter('ALL')}
              className="px-3 py-1.5 rounded-xl text-xs font-mono-tech bg-blue-100 text-[#1D4ED8]"
            >
              Zona: {selectedZoneFilter} ×
            </button>
          )}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={itemSearch}
            onChange={(e) => setItemSearch(e.target.value)}
            placeholder="Cari nama barang atau SKU..."
            className="w-full pl-8 pr-3.5 py-2 rounded-xl bg-[#EEF4FF]/70 border border-blue-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-mono-tech text-[11px] uppercase text-[#2563EB]">INVENTARIS AKTIF</div>
            <h2 className="font-display text-2xl font-bold text-[#09142B]">Daftar Barang di Dalam Gudang</h2>
          </div>
          {userRole === 'admin' && (
            <button
              onClick={() => navigateTo('admin')}
              className="px-4 py-2 rounded-xl bg-[#2563EB] text-white font-display text-xs font-semibold flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Kelola di Admin Panel</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className={`bg-white rounded-3xl p-5 arch-card flex flex-col justify-between transition-all hover:-translate-y-1 ${
                idx % 3 === 1 ? 'lg:translate-y-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-tech text-[11px] font-semibold text-[#2563EB] bg-[#EEF4FF] px-2.5 py-1 rounded-lg border border-blue-100">
                    {item.sku}
                  </span>
                  <span className="font-mono-tech text-[11px] px-2.5 py-0.5 rounded-full bg-[#09142B] text-white">
                    {item.zone}
                  </span>
                </div>
                <div className="h-36 rounded-2xl bg-linear-to-br from-[#EEF4FF] to-white border border-blue-100 flex items-center justify-center mb-4 relative overflow-hidden">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full object-contain p-2 relative z-10"
                    />
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-blueprint opacity-60" />
                      <ItemIllustration type={item.illustration} />
                    </>
                  )}
                </div>
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#2563EB]">
                  {item.category}
                </div>
                <h3 className="font-display text-lg font-bold text-[#09142B] mt-0.5">{item.name}</h3>
              </div>

              <div className="pt-4 mt-4 border-t border-blue-100 flex items-center justify-between">
                <div>
                  <div className="font-mono-tech text-[10px] text-[#0F2147]/60 uppercase">Stok Tersedia</div>
                  <div className="font-display font-bold text-xl text-[#09142B]">
                    {item.qty} <span className="text-xs font-mono-tech text-[#2563EB]">{item.unit}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono-tech text-[10px] text-[#0F2147]/60 uppercase">Update Terakhir</div>
                  <div className="font-mono-tech text-[11px] text-[#0F2147]">{item.updatedAt}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-5 sm:p-6 arch-card">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <div className="font-mono-tech text-[11px] uppercase text-[#2563EB]">LOG PERGERAKAN STOK</div>
            <h3 className="font-display text-xl font-bold text-[#09142B]">Riwayat Barang Masuk &amp; Keluar</h3>
          </div>
          <span className="font-mono-tech text-xs text-[#0F2147]/70">Otomatis diperbarui dari Admin Panel</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-blue-100 font-mono-tech text-[11px] uppercase text-[#0F2147]/70">
                <th className="py-2.5 pr-3">ID Log</th>
                <th className="py-2.5 px-3">Barang</th>
                <th className="py-2.5 px-3">Zona</th>
                <th className="py-2.5 px-3">Jumlah</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 pl-3 text-right">Waktu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50 text-sm">
              {inboundLogs.slice(0, 8).map((log) => (
                <tr key={log.id} className="hover:bg-[#EEF4FF]/40">
                  <td className="py-3 pr-3 font-mono-tech text-xs font-semibold text-[#2563EB]">{log.id}</td>
                  <td className="py-3 px-3 font-medium text-[#09142B]">
                    {log.itemName}
                    <span className="ml-2 font-mono-tech text-[10px] text-[#0F2147]/60">{log.sku}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-mono-tech text-xs px-2 py-0.5 rounded bg-[#09142B] text-white">{log.zone}</span>
                  </td>
                  <td className="py-3 px-3 font-mono-tech text-xs font-semibold">
                    {log.type === 'Masuk' ? '+' : '-'}{log.qty} PLT
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        log.type === 'Masuk' ? 'bg-blue-100 text-[#1D4ED8]' : 'bg-[#09142B] text-white'
                      }`}
                    >
                      {log.type === 'Masuk' ? 'Barang Masuk' : 'Barang Keluar'}
                    </span>
                  </td>
                  <td className="py-3 pl-3 text-right font-mono-tech text-xs text-[#0F2147]/70">{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}