'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Minus, Plus, PlusCircle, ShieldCheck, Trash2 } from 'lucide-react';
import { TOTAL_WAREHOUSE_CAPACITY, ZONES } from '../data/mockWarehouse';
import { useWarehouse } from '../context/warehousecontext';
import { IllustrationType, WarehouseItem } from '../types/warehouse';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const QUICK_STEP = 1;

type ItemWithBackendId = WarehouseItem & {
  backendId?: number;
};

export default function AdminView() {
  const {
    userRole,
    token,
    items,
    totalOccupied,
    remainingCapacity,
    navigateTo,
    addNewItem,
    increaseItemStock,
    decreaseItemStock,
    removeItem,
    showNotification
  } = useWarehouse();

  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState('Elektronik & Energi');
  const [zone, setZone] = useState('ZN-B');
  const [qty, setQty] = useState<number>(25);
  const [illustration] = useState<IllustrationType>('rack');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (userRole !== 'admin') return null;

  const getAuthToken = (): string | null => {
    if (token) return token;
    if (typeof window !== 'undefined') {
      return localStorage.getItem('access_token');
    }
    return null;
  };

  const getBackendItemId = (item: WarehouseItem): number | undefined => {
    const withBackend = item as ItemWithBackendId;
    if (
      typeof withBackend.backendId === 'number' &&
      Number.isInteger(withBackend.backendId) &&
      withBackend.backendId > 0
    ) {
      return withBackend.backendId;
    }
    if (/^\d+$/.test(String(item.id))) {
      const parsed = Number(item.id);
      if (parsed > 0) return parsed;
    }
    return undefined;
  };

  const getLocalNextId = (): number => {
    const existingBackendIds = (items as ItemWithBackendId[])
      .map((item) => item.backendId)
      .filter((id): id is number => typeof id === 'number' && Number.isInteger(id) && id > 0);

    const existingNumericIds = items
      .map((item) => (/^\d+$/.test(String(item.id)) ? Number(item.id) : 0))
      .filter((id) => Number.isInteger(id) && id > 0);

    return Math.max(items.length + 1, ...existingBackendIds, ...existingNumericIds);
  };

  const resolveNextBackendId = async (): Promise<number> => {
    const localNext = getLocalNextId();

    try {
      const res = await fetch(`${API_URL}/items/next-id`);
      if (res.ok) {
        const data = await res.json();
        const serverNextId = Number(data?.next_item_id);
        if (Number.isInteger(serverNextId) && serverNextId > 0) {
          return Math.max(localNext, serverNextId);
        }
      }
    } catch {
      // Gunakan nomor berurutan lokal jika endpoint /items/next-id belum tersedia
    }

    return localNext;
  };

  const attachBackendIdToLatestItem = (backendId: number) => {
    const target = [...items].reverse().find((i) => !(i as ItemWithBackendId).backendId);
    if (target) {
      (target as ItemWithBackendId).backendId = backendId;
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setImageFile(null);
      setImagePreview(null);
      return;
    }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleCreateItem = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || qty <= 0 || submitting) return;

    if (totalOccupied + qty > TOTAL_WAREHOUSE_CAPACITY) {
      showNotification(
        'KAPASITAS PENUH',
        'Melebihi Kapasitas Gudang',
        `Sisa kapasitas gudang saat ini hanya ${remainingCapacity} palet.`
      );
      return;
    }

    const authToken = getAuthToken();
    if (!authToken) {
      showNotification(
        'AUTENTIKASI JWT',
        'Token Admin Tidak Ditemukan',
        'Silakan login ulang sebagai admin agar data tersimpan ke backend.'
      );
      return;
    }

    setSubmitting(true);
    const nextNumber = await resolveNextBackendId();
    const skuCode = sku.trim().toUpperCase() || `GDG-${String(nextNumber).padStart(3, '0')}`;

    try {
      let uploadedImageUrl: string | null = null;

      if (imageFile) {
        const formData = new FormData();
        formData.append('file', imageFile);

        const uploadRes = await fetch(`${API_URL}/upload-image`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${authToken}`
          },
          body: formData
        });

        const uploadData = await uploadRes.json().catch(() => ({}));
        if (!uploadRes.ok) {
          showNotification(
            `UPLOAD ${uploadRes.status}`,
            'Gagal Mengunggah Gambar',
            uploadData.detail || 'File gambar gagal disimpan ke server FastAPI.'
          );
          return;
        }
        uploadedImageUrl = uploadData.image_url || null;
      }

      const response = await fetch(`${API_URL}/items/${nextNumber}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`
        },
        body: JSON.stringify({
          name: name.trim(),
          jumlah: qty,
          kode_sku: skuCode,
          jumlah_palet: qty,
          zona: zone,
          ikon: uploadedImageUrl || illustration,
          image_url: uploadedImageUrl,
          kategori: category
        })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        showNotification(
          `BACKEND ${response.status}`,
          'Gagal Menyimpan ke Backend',
          data.detail || 'Permintaan POST /items ditolak oleh server FastAPI.'
        );
        return;
      }

      addNewItem({
        name: name.trim(),
        sku: skuCode,
        category,
        zone,
        qty,
        illustration,
        imageUrl: uploadedImageUrl
      });

      const createdBackendId = Number(data?.item_id) || nextNumber;
      attachBackendIdToLatestItem(createdBackendId);

      setName('');
      setSku('');
      setQty(25);
      setImageFile(null);
      setImagePreview(null);
    } catch {
      showNotification(
        'KONEKSI API',
        'Backend Tidak Terjangkau',
        'Pastikan server FastAPI aktif di http://localhost:8000.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const syncStockToBackend = async (item: WarehouseItem, delta: number) => {
    const authToken = getAuthToken();
    const backendItemId = getBackendItemId(item);
    if (!authToken || !backendItemId || delta === 0) return;

    try {
      await fetch(`${API_URL}/items/${backendItemId}/stok`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`
        },
        body: JSON.stringify({ delta })
      });
    } catch {
      // Biarkan pembaruan UI tetap berjalan bila koneksi terputus
    }
  };

  const handleIncrease = async (item: WarehouseItem) => {
    increaseItemStock(item.id, QUICK_STEP);
    await syncStockToBackend(item, QUICK_STEP);
  };

  const handleDecrease = async (item: WarehouseItem) => {
    if (item.qty <= 0) return;
    const actualDelta = -Math.min(item.qty, QUICK_STEP);
    decreaseItemStock(item.id, QUICK_STEP);
    await syncStockToBackend(item, actualDelta);
  };

  const handleRemove = async (item: WarehouseItem) => {
    const authToken = getAuthToken();
    const backendItemId = getBackendItemId(item);
    removeItem(item.id);

    if (authToken && backendItemId) {
      try {
        await fetch(`${API_URL}/items/${backendItemId}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${authToken}`
          }
        });
      } catch {
        // Abaikan error jaringan saat penghapusan lokal
      }
    }
  };

  return (
    <section className="space-y-8">
      <div className="bg-[#09142B] bg-blueprint-dark text-white rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6 offset-cobalt-shadow">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#60A5FA] uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>ADMIN PANEL // KONTROL INVENTARIS</span>
          </div>
          <h1 className="font-display text-3xl font-bold">Manajemen Barang &amp; Kapasitas</h1>
          <p className="text-sm text-blue-100/80">
            Setiap penambahan atau pengurangan barang di sini akan otomatis memperbarui daftar di{' '}
            <strong>Our Product</strong>, grafik <strong>Barang Masuk</strong>, dan{' '}
            <strong>Kapasitas Terisi</strong>.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#0F2147] border border-white/10 rounded-2xl p-4">
            <div className="font-mono-tech text-[10px] text-blue-300 uppercase">Terisi / Total</div>
            <div className="font-display text-xl font-bold mt-1">
              {totalOccupied} / {TOTAL_WAREHOUSE_CAPACITY}
            </div>
          </div>
          <div className="bg-[#2563EB] rounded-2xl p-4">
            <div className="font-mono-tech text-[10px] text-blue-100 uppercase">Sisa Kapasitas</div>
            <div className="font-display text-xl font-bold mt-1">{remainingCapacity} PLT</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 arch-card h-fit">
          <div className="font-mono-tech text-[11px] uppercase text-[#2563EB]">INPUT BARANG MASUK BARU</div>
          <h2 className="font-display text-xl font-bold text-[#09142B] mt-1 mb-4">Tambah Jenis Barang</h2>

          <form onSubmit={handleCreateItem} className="space-y-3.5">
            <div>
              <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Nama Barang</label>
              <input
                type="text"
                required
                disabled={submitting}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder=""
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/50 border border-blue-200 text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Kode SKU</label>
                <input
                  type="text"
                  disabled={submitting}
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder=""
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/50 border border-blue-200 font-mono-tech text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Jumlah (Palet)</label>
                <input
                  type="number"
                  min="1"
                  max={remainingCapacity || 1}
                  required
                  disabled={submitting}
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/50 border border-blue-200 font-mono-tech text-xs text-black focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Zona</label>
                <select
                  disabled={submitting}
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#EEF4FF]/50 border border-blue-200 font-mono-tech text-xs text-black"
                >
                  {ZONES.map((z) => (
                    <option key={z.code} value={z.code}>
                      {z.code}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Gambar Barang</label>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  disabled={submitting}
                  onChange={handleImageChange}
                  className="w-full px-2.5 py-2 rounded-xl bg-[#EEF4FF]/50 border border-blue-200 text-xs text-black file:mr-2 file:py-1 file:px-2 file:rounded-lg file:border-0 file:bg-[#2563EB] file:text-white file:text-[11px]"
                />
              </div>
            </div>
            {imagePreview && (
              <div className="rounded-xl border border-blue-100 bg-[#EEF4FF]/40 p-2">
                <img
                  src={imagePreview}
                  alt="Preview barang"
                  className="h-24 w-full object-contain rounded-lg"
                />
              </div>
            )}
            <div>
              <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Kategori</label>
              <select
                disabled={submitting}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/50 border border-blue-200 text-xs text-black"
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
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white font-display font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{submitting ? 'Menyimpan ke Backend...' : 'Simpan & Catat Barang Masuk'}</span>
            </button>
          </form>
        </div>

        <div className="lg:col-span-8 bg-white rounded-3xl p-6 arch-card">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <div className="font-mono-tech text-[11px] uppercase text-[#2563EB]">STOK GUDANG AKTIF</div>
              <h2 className="font-display text-xl font-bold text-[#09142B]">Tambah / Kurangi Kuantitas Barang</h2>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('products')}
              className="font-mono-tech text-xs text-[#2563EB] hover:underline flex items-center gap-1"
            >
              <span>Cek Hasil di Our Product</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-blue-100 font-mono-tech text-[11px] uppercase text-[#0F2147]/70">
                  <th className="py-2.5 pr-2 w-12">No</th>
                  <th className="py-2.5 px-3">Barang</th>
                  <th className="py-2.5 px-3">Zona</th>
                  <th className="py-2.5 px-3">Stok Saat Ini</th>
                  <th className="py-2.5 pl-3 text-right">Atur Stok</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-50 text-sm">
                {items.map((item, index) => (
                  <tr key={item.id} className="hover:bg-[#EEF4FF]/30">
                    <td className="py-3 pr-2 font-mono-tech text-xs font-bold text-[#09142B]">
                      {index + 1}
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-[#09142B]">{item.name}</div>
                      <div className="font-mono-tech text-[10px] text-[#2563EB] mt-0.5">{item.sku}</div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="font-mono-tech text-xs px-2 py-0.5 rounded bg-[#09142B] text-white">
                        {item.zone}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-mono-tech text-sm font-bold text-[#09142B]">{item.qty} PLT</td>
                    <td className="py-3 pl-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleDecrease(item)}
                          className="p-1.5 rounded-lg bg-[#EEF4FF] hover:bg-blue-200 text-[#09142B]"
                          title="Kurangi 1 Stok"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleIncrease(item)}
                          className="p-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
                          title="Tambah 1 Stok"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemove(item)}
                          className="p-1.5 rounded-lg bg-white border border-blue-200 hover:bg-red-50 text-red-600 ml-1"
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