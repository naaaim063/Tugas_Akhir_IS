'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Minus, Plus, PlusCircle, ShieldCheck, Trash2 } from 'lucide-react';
import { TOTAL_WAREHOUSE_CAPACITY, ZONES } from '../data/mockWarehouse';
import { useWarehouse } from '../context/warehousecontext';
import { IllustrationType } from '../types/warehouse';

export default function AdminView() {
  const {
    userRole,
    items,
    totalOccupied,
    remainingCapacity,
    navigateTo,
    addNewItem,
    increaseItemStock,
    decreaseItemStock,
    removeItem
  } = useWarehouse();

  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState('Elektronik & Energi');
  const [zone, setZone] = useState('ZN-B');
  const [qty, setQty] = useState<number>(25);
  const [illustration, setIllustration] = useState<IllustrationType>('rack');
  const [adjustStep, setAdjustStep] = useState<Record<string, number>>({});

  if (userRole !== 'admin') return null;

  const handleCreateItem = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addNewItem({ name, sku, category, zone, qty, illustration });
    setName('');
    setSku('');
    setQty(25);
  };

  const getStepAmount = (itemId: string): number => {
    return adjustStep[itemId] ?? 10;
  };

  const updateStepAmount = (itemId: string, val: string) => {
    setAdjustStep((prev) => ({ ...prev, [itemId]: Number(val) || 1 }));
  };

  return (
    <section className="space-y-8">
      <div className="bg-[#1A1A1E] bg-blueprint-dark text-white rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6 offset-orange-shadow border border-zinc-800">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#F97316] uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>ADMIN PANEL // KONTROL INVENTARIS</span>
          </div>
          <h1 className="font-display text-3xl font-bold">Manajemen Barang &amp; Kapasitas</h1>
          <p className="text-sm text-zinc-300">
            Setiap penambahan atau pengurangan barang di sini akan otomatis memperbarui daftar di{' '}
            <strong>Our Product</strong>, grafik <strong>Barang Masuk</strong>, dan{' '}
            <strong>Kapasitas Terisi</strong>.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-4">
            <div className="font-mono-tech text-[10px] text-zinc-400 uppercase">Terisi / Total</div>
            <div className="font-display text-xl font-bold mt-1 text-white">
              {totalOccupied} / {TOTAL_WAREHOUSE_CAPACITY}
            </div>
          </div>
          <div className="bg-[#EA580C] rounded-2xl p-4">
            <div className="font-mono-tech text-[10px] text-orange-100 uppercase">Sisa Kapasitas</div>
            <div className="font-display text-xl font-bold mt-1 text-white">{remainingCapacity} PLT</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 arch-card h-fit">
          <div className="font-mono-tech text-[11px] uppercase text-[#EA580C] font-semibold">
            INPUT BARANG MASUK BARU
          </div>
          <h2 className="font-display text-xl font-bold text-[#111111] mt-1 mb-4">Tambah Jenis Barang</h2>

          <form onSubmit={handleCreateItem} className="space-y-3.5">
            <div>
              <label className="block font-mono-tech text-[11px] uppercase text-zinc-700 mb-1">Nama Barang</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Baterai Lithium Rack 48V"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono-tech text-[11px] uppercase text-zinc-700 mb-1">Kode SKU</label>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="GDG-BAT-07"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 font-mono-tech text-xs text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-[11px] uppercase text-zinc-700 mb-1">
                  Jumlah (Palet)
                </label>
                <input
                  type="number"
                  min="1"
                  max={remainingCapacity || 1}
                  required
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 font-mono-tech text-xs text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono-tech text-[11px] uppercase text-zinc-700 mb-1">Zona</label>
                <select
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 font-mono-tech text-xs text-[#111111]"
                >
                  {ZONES.map((z) => (
                    <option key={z.code} value={z.code}>
                      {z.code}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono-tech text-[11px] uppercase text-zinc-700 mb-1">Ikon</label>
                <select
                  value={illustration}
                  onChange={(e) => setIllustration(e.target.value as IllustrationType)}
                  className="w-full px-3 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-xs text-[#111111]"
                >
                  <option value="rack">Rak / Palet</option>
                  <option value="cold">Cold Storage</option>
                  <option value="agv">Mesin / AGV</option>
                  <option value="iot">Sensor / IoT</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block font-mono-tech text-[11px] uppercase text-zinc-700 mb-1">Kategori</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-xs text-[#111111]"
              >
                <option value="Elektronik & Energi">Elektronik &amp; Energi</option>
                <option value="Farmasi Cold-Chain">Farmasi Cold-Chain</option>
                <option value="Mesin Industri">Mesin Industri</option>
                <option value="Perangkat IoT">Perangkat IoT</option>
                <option value="Material Logistik">Material Logistik</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-display font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Simpan &amp; Catat Barang Masuk</span>
            </button>
          </form>
        </div>

        <div className="lg:col-span-8 bg-white rounded-3xl p-6 arch-card">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <div className="font-mono-tech text-[11px] uppercase text-[#EA580C] font-semibold">
                STOK GUDANG AKTIF
              </div>
              <h2 className="font-display text-xl font-bold text-[#111111]">Tambah / Kurangi Kuantitas Barang</h2>
            </div>
            <button
              onClick={() => navigateTo('products')}
              className="font-mono-tech text-xs text-[#EA580C] hover:underline flex items-center gap-1"
            >
              <span>Cek Hasil di Our Product</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 font-mono-tech text-[11px] uppercase text-zinc-500">
                  <th className="py-2.5 pr-3">Barang</th>
                  <th className="py-2.5 px-3">Zona</th>
                  <th className="py-2.5 px-3">Stok Saat Ini</th>
                  <th className="py-2.5 px-3">Langkah (+/-)</th>
                  <th className="py-2.5 pl-3 text-right">Aksi Cepat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-sm">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-orange-50/30">
                    <td className="py-3 pr-3">
                      <div className="font-semibold text-[#111111]">{item.name}</div>
                      <div className="font-mono-tech text-[10px] text-[#EA580C]">{item.sku}</div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="font-mono-tech text-xs px-2 py-0.5 rounded bg-[#141414] text-white">
                        {item.zone}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-mono-tech text-sm font-bold text-[#111111]">{item.qty} PLT</td>
                    <td className="py-3 px-3">
                      <input
                        type="number"
                        min="1"
                        max="500"
                        value={getStepAmount(item.id)}
                        onChange={(e) => updateStepAmount(item.id, e.target.value)}
                        className="w-16 px-2 py-1 rounded-lg border border-zinc-300 font-mono-tech text-xs text-center text-[#111111]"
                      />
                    </td>
                    <td className="py-3 pl-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => decreaseItemStock(item.id, getStepAmount(item.id))}
                          className="p-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-[#111111]"
                          title="Kurangi Stok"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => increaseItemStock(item.id, getStepAmount(item.id))}
                          className="p-1.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white"
                          title="Tambah Stok"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1.5 rounded-lg bg-white border border-zinc-200 hover:bg-red-50 text-red-600 ml-1"
                          title="Hapus Barang"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}