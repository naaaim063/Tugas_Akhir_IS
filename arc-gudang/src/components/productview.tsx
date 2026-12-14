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

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

function resolveItemImageSrc(rawImage?: string | null): string | null {
  if (!rawImage || typeof rawImage !== 'string') return null;
  const trimmed = rawImage.trim();
  if (!trimmed) return null;

  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:')
  ) {
    return trimmed;
  }

  if (trimmed.startsWith('/')) {
    return `${API_URL}${trimmed}`;
  }

  if (trimmed.startsWith('uploads/')) {
    return `${API_URL}/${trimmed}`;
  }

  return null;
}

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
  const [failedImageIds, setFailedImageIds] = useState<Record<string, boolean>>({});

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
        <div className="lg:col-span-5 bg-[#1A1A1E] bg-blueprint-dark text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between offset-orange-shadow border border-zinc-800">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#F97316]">
                KAPASITAS GUDANG
              </span>
              <span className="font-mono-tech text-xs px-2.5 py-0.5 rounded-full bg-[#EA580C]/25 border border-[#F97316]/40 text-orange-200">
                {occupancyPct}% TERISI
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-4xl sm:text-5xl font-bold text-white">
                {totalOccupied.toLocaleString('id-ID')}
              </span>
              <span className="font-mono-tech text-sm text-zinc-400">
                / {TOTAL_WAREHOUSE_CAPACITY.toLocaleString('id-ID')} Palet
              </span>
            </div>
            <p className="text-xs text-zinc-300 mt-1">
              Sisa ruang tersedia: <strong className="text-white">{remainingCapacity.toLocaleString('id-ID')} Palet</strong>
            </p>
            <div className="w-full h-3 bg-[#0B0B0D] rounded-full overflow-hidden mt-4 border border-zinc-800">
              <div
                className="h-full bg-[#EA580C] rounded-full transition-all duration-500"
                style={{ width: `${occupancyPct}%` }}
              />
            </div>
          </div>

          <div className="space-y-3 mt-6 pt-5 border-t border-zinc-800">
            <div className="font-mono-tech text-[11px] uppercase text-[#F97316]">Rincian Kapasitas per Zona</div>
            {zoneStats.map((z) => (
              <button
                key={z.code}
                type="button"
                onClick={() => toggleZoneFilter(z.code)}
                className={`w-full text-left p-3 rounded-2xl border transition-all ${
                  selectedZoneFilter === z.code
                    ? 'bg-[#EA580C]/20 border-[#F97316]'
                    : 'bg-[#121215]/90 border-zinc-800 hover:border-orange-500/50'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-zinc-100">
                    <span className="font-mono-tech text-[#F97316] mr-2">{z.code}</span>
                    {z.name}
                  </span>
                  <span className="font-mono-tech text-zinc-300">
                    {z.used} / {z.maxCap} PLT ({z.pct}%)
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[#0B0B0D] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#F97316] rounded-full transition-all duration-500"
                    style={{ width: `${z.pct}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 arch-card flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#EA580C] font-semibold">
                ARUS BARANG MASUK &amp; KELUAR
              </div>
              <h2 className="font-display text-2xl font-bold text-[#111111]">Statistik Barang Masuk Gudang</h2>
            </div>
            <div className="flex items-center gap-2 bg-orange-50 border border-orange-200 px-3.5 py-2 rounded-xl">
              <TrendingUp className="w-4 h-4 text-[#EA580C]" />
              <div className="font-mono-tech text-xs">
                <span className="text-zinc-600">Total Tercatat Masuk: </span>
                <strong className="text-[#111111]">{totalInboundCount} PLT</strong>
              </div>
            </div>
          </div>

          <div className="relative h-64 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={liveChartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" vertical={false} />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 11, fill: '#52525B', fontFamily: 'JetBrains Mono' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#52525B', fontFamily: 'JetBrains Mono' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #E4E4E7',
                      fontFamily: 'JetBrains Mono',
                      fontSize: '12px'
                    }}
                  />
                  <Legend wrapperStyle={{ fontFamily: 'JetBrains Mono', fontSize: '11px' }} />
                  <Bar dataKey="masuk" name="Barang Masuk (PLT)" fill="#EA580C" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="keluar" name="Barang Keluar (PLT)" fill="#141414" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full rounded-2xl bg-zinc-100 animate-pulse" />
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-zinc-200 text-[#111111]">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#141414] text-white'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-orange-50 hover:text-[#EA580C]'
              }`}
            >
              {cat}
            </button>
          ))}
          {selectedZoneFilter !== 'ALL' && (
            <button
              type="button"
              onClick={() => setSelectedZoneFilter('ALL')}
              className="px-3 py-1.5 rounded-xl text-xs font-mono-tech bg-orange-100 text-[#C2410C]"
            >
              Zona: {selectedZoneFilter} ×
            </button>
          )}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={itemSearch}
            onChange={(e) => setItemSearch(e.target.value)}
            placeholder="Cari nama barang atau SKU..."
            className="w-full pl-8 pr-3.5 py-2 rounded-xl bg-zinc-50 border border-zinc-300 text-xs text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-mono-tech text-[11px] uppercase text-[#F97316] font-semibold">INVENTARIS AKTIF</div>
            <h2 className="font-display text-2xl font-bold text-white">Daftar Barang di Dalam Gudang</h2>
          </div>
          {userRole === 'admin' && (
            <button
              type="button"
              onClick={() => navigateTo('admin')}
              className="px-4 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-display text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Kelola di Admin Panel</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const rawItem = item as typeof item & {
              imageUrl?: string | null;
              image_url?: string | null;
              ikon?: string | null;
            };
            const imageSrc = !failedImageIds[String(item.id)]
              ? resolveItemImageSrc(rawItem.imageUrl ?? rawItem.image_url ?? rawItem.ikon)
              : null;

            return (
              <article
                key={item.id}
                className={`group bg-white rounded-3xl p-5 arch-card flex flex-col justify-between transition-all hover:-translate-y-1 ${
                  idx % 3 === 1 ? 'lg:translate-y-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono-tech text-[11px] font-semibold text-[#EA580C] bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200">
                      {item.sku}
                    </span>
                    <span className="font-mono-tech text-[11px] px-2.5 py-0.5 rounded-full bg-[#141414] text-white">
                      {item.zone}
                    </span>
                  </div>
                  <div className="h-44 w-full rounded-2xl bg-gradient-to-br from-orange-50 to-zinc-100 border border-zinc-200 flex items-center justify-center mb-4 relative overflow-hidden">
                    {imageSrc ? (
                      <img
                        src={imageSrc}
                        alt={item.name}
                        onError={() =>
                          setFailedImageIds((prev) => ({ ...prev, [String(item.id)]: true }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="p-3 flex items-center justify-center">
                        <ItemIllustration type={item.illustration} />
                      </div>
                    )}
                  </div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#EA580C] font-semibold">
                    {item.category}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111111] mt-0.5">{item.name}</h3>
                </div>

                <div className="pt-4 mt-4 border-t border-zinc-200 flex items-center justify-between">
                  <div>
                    <div className="font-mono-tech text-[10px] text-zinc-500 uppercase">Stok Tersedia</div>
                    <div className="font-display font-bold text-xl text-[#111111]">
                      {item.qty} <span className="text-xs font-mono-tech text-[#EA580C]">{item.unit}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono-tech text-[10px] text-zinc-500 uppercase">Update Terakhir</div>
                    <div className="font-mono-tech text-[11px] text-zinc-700">{item.updatedAt}</div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-5 sm:p-6 arch-card">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <div className="font-mono-tech text-[11px] uppercase text-[#EA580C] font-semibold">
              LOG PERGERAKAN STOK
            </div>
            <h3 className="font-display text-xl font-bold text-[#111111]">Riwayat Barang Masuk &amp; Keluar</h3>
          </div>
          <span className="font-mono-tech text-xs text-zinc-500">Otomatis diperbarui dari Admin Panel</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 font-mono-tech text-[11px] uppercase text-zinc-500">
                <th className="py-2.5 pr-3">ID Log</th>
                <th className="py-2.5 px-3">Barang</th>
                <th className="py-2.5 px-3">Zona</th>
                <th className="py-2.5 px-3">Jumlah</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 pl-3 text-right">Waktu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-sm">
              {inboundLogs.slice(0, 8).map((log) => (
                <tr key={log.id} className="hover:bg-orange-50/40">
                  <td className="py-3 pr-3 font-mono-tech text-xs font-semibold text-[#EA580C]">{log.id}</td>
                  <td className="py-3 px-3 font-medium text-[#111111]">
                    {log.itemName}
                    <span className="ml-2 font-mono-tech text-[10px] text-zinc-500">{log.sku}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-mono-tech text-xs px-2 py-0.5 rounded bg-[#141414] text-white">
                      {log.zone}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono-tech text-xs font-semibold text-[#111111]">
                    {log.type === 'Masuk' ? '+' : '-'}
                    {log.qty} PLT
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        log.type === 'Masuk' ? 'bg-orange-100 text-[#C2410C]' : 'bg-[#141414] text-white'
                      }`}
                    >
                      {log.type === 'Masuk' ? 'Barang Masuk' : 'Barang Keluar'}
                    </span>
                  </td>
                  <td className="py-3 pl-3 text-right font-mono-tech text-xs text-zinc-500">{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}