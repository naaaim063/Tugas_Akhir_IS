'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, Minus, Plus, PlusCircle, ShieldCheck, Trash2 } from 'lucide-react';
import { TOTAL_WAREHOUSE_CAPACITY, ZONES } from '../data/mockWarehouse';
import { useWarehouse } from '../context/warehousecontext';
import { IllustrationType, WarehouseItem } from '../types/warehouse';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const CONTACT_STORAGE_KEY = 'arcvault_contact_messages';

type ItemWithBackendId = WarehouseItem & {
  backendId?: number;
};

type ContactRecord = {
  id: number | string;
  name: string;
  email?: string;
  whatsapp?: string;
  message: string;
  created_at?: string;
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
  const [adjustStep, setAdjustStep] = useState<Record<string, number>>({});

  const [contacts, setContacts] = useState<ContactRecord[]>([]);
  const [loadingContacts, setLoadingContacts] = useState(false);

  const getAuthToken = useCallback((): string | null => {
    if (token) return token;
    if (typeof window !== 'undefined') {
      return localStorage.getItem('access_token');
    }
    return null;
  }, [token]);

  const fetchContactMessages = useCallback(async () => {
    setLoadingContacts(true);
    let localMessages: ContactRecord[] = [];

    if (typeof window !== 'undefined') {
      try {
        const rawLocal = JSON.parse(localStorage.getItem(CONTACT_STORAGE_KEY) || '[]');
        if (Array.isArray(rawLocal)) {
          localMessages = rawLocal.map((item, idx) => ({
            id: item?.id ?? `local-${idx}`,
            name: item?.name || '-',
            email: item?.email || '',
            whatsapp: item?.whatsapp || '',
            message: item?.message || '',
            created_at: item?.created_at || item?.createdAt || ''
          }));
        }
      } catch {
        // Abaikan error parse lokal
      }
    }

    try {
      const authToken = getAuthToken();
      const headers: HeadersInit = {};
      if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
      }

      const res = await fetch(`${API_URL}/contact`, {
        headers,
        cache: 'no-store'
      });

      if (res.ok) {
        const data = await res.json();
        const serverList: ContactRecord[] = Array.isArray(data?.contacts)
          ? data.contacts
          : Array.isArray(data)
          ? data
          : [];
        setContacts([...serverList, ...localMessages]);
        setLoadingContacts(false);
        return;
      }
    } catch {
      // Tetap tampilkan pesan lokal bila backend tidak merespons
    }

    setContacts(localMessages);
    setLoadingContacts(false);
  }, [getAuthToken]);

  useEffect(() => {
    if (userRole === 'admin') {
      fetchContactMessages();
    }
  }, [userRole, fetchContactMessages]);

  if (userRole !== 'admin') return null;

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
      showNotification?.(
        'KAPASITAS PENUH',
        'Melebihi Kapasitas Gudang',
        `Sisa kapasitas gudang saat ini hanya ${remainingCapacity} palet.`
      );
      return;
    }

    const authToken = getAuthToken();
    setSubmitting(true);
    const nextNumber = await resolveNextBackendId();
    const skuCode = sku.trim().toUpperCase() || `GDG-${String(nextNumber).padStart(3, '0')}`;

    try {
      let uploadedImageUrl: string | null = null;

      if (imageFile) {
        const formData = new FormData();
        formData.append('file', imageFile);

        const uploadHeaders: HeadersInit = {};
        if (authToken) {
          uploadHeaders.Authorization = `Bearer ${authToken}`;
        }

        const uploadRes = await fetch(`${API_URL}/upload-image`, {
          method: 'POST',
          headers: uploadHeaders,
          body: formData
        });

        const uploadData = await uploadRes.json().catch(() => ({}));
        if (!uploadRes.ok) {
          showNotification?.(
            `UPLOAD ${uploadRes.status}`,
            'Gagal Mengunggah Gambar',
            uploadData.detail || 'File gambar gagal disimpan ke server FastAPI.'
          );
          return;
        }
        uploadedImageUrl = uploadData.image_url || null;
      }

      const itemHeaders: HeadersInit = {
        'Content-Type': 'application/json'
      };
      if (authToken) {
        itemHeaders.Authorization = `Bearer ${authToken}`;
      }

      const response = await fetch(`${API_URL}/items/${nextNumber}`, {
        method: 'POST',
        headers: itemHeaders,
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
        showNotification?.(
          `BACKEND ${response.status}`,
          'Gagal Menyimpan ke Backend',
          data.detail || 'Permintaan POST /items ditolak oleh server FastAPI.'
        );
        return;
      }

      const createdBackendId = Number(data?.item_id) || nextNumber;

      addNewItem({
        name: name.trim(),
        sku: skuCode,
        category,
        zone,
        qty,
        illustration,
        imageUrl: uploadedImageUrl,
        backendId: createdBackendId
      });

      attachBackendIdToLatestItem(createdBackendId);

      setName('');
      setSku('');
      setQty(25);
      setImageFile(null);
      setImagePreview(null);
    } catch {
      addNewItem({
        name: name.trim(),
        sku: skuCode,
        category,
        zone,
        qty,
        illustration,
        imageUrl: imagePreview
      });
      setName('');
      setSku('');
      setQty(25);
      setImageFile(null);
      setImagePreview(null);
      showNotification?.(
        'MODE LOKAL',
        'Backend Belum Terjangkau',
        'Barang ditambahkan ke state lokal (pastikan FastAPI aktif di http://localhost:8000).'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const getStepAmount = (itemId: string): number => {
    return adjustStep[itemId] ?? 10;
  };

  const updateStepAmount = (itemId: string, val: string) => {
    setAdjustStep((prev) => ({ ...prev, [itemId]: Number(val) || 1 }));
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
    const step = getStepAmount(item.id);
    increaseItemStock(item.id, step);
    await syncStockToBackend(item, step);
  };

  const handleDecrease = async (item: WarehouseItem) => {
    if (item.qty <= 0) return;
    const step = getStepAmount(item.id);
    const actualDelta = -Math.min(item.qty, step);
    decreaseItemStock(item.id, step);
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
                disabled={submitting}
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
                  disabled={submitting}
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
                  disabled={submitting}
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 font-mono-tech text-xs text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono-tech text-[11px] uppercase text-zinc-700 mb-1">Zona</label>
              <select
                disabled={submitting}
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 font-mono-tech text-xs text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
              >
                {ZONES.map((z) => (
                  <option key={z.code} value={z.code}>
                    {z.code}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-mono-tech text-[11px] uppercase text-zinc-700 mb-1">
                Gambar Barang (Upload)
              </label>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                disabled={submitting}
                onChange={handleImageChange}
                className="w-full px-2.5 py-2 rounded-xl bg-zinc-50 border border-zinc-300 text-xs text-[#111111] file:mr-2.5 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:bg-[#EA580C] hover:file:bg-[#C2410C] file:text-white file:text-[11px] file:font-mono-tech"
              />
            </div>

            {imagePreview && (
              <div className="rounded-xl border border-orange-200 bg-orange-50/50 p-2">
                <img
                  src={imagePreview}
                  alt="Preview barang"
                  className="h-24 w-full object-contain rounded-lg"
                />
              </div>
            )}

            <div>
              <label className="block font-mono-tech text-[11px] uppercase text-zinc-700 mb-1">Kategori</label>
              <select
                disabled={submitting}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-300 text-xs text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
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
              className="w-full py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-60 text-white font-display font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{submitting ? 'Menyimpan...' : 'Simpan & Catat Barang Masuk'}</span>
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
              type="button"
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
                          type="button"
                          onClick={() => handleDecrease(item)}
                          className="p-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-[#111111]"
                          title="Kurangi Stok"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleIncrease(item)}
                          className="p-1.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white"
                          title="Tambah Stok"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemove(item)}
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

      <div className="bg-white rounded-3xl p-6 arch-card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <div className="font-mono-tech text-[11px] uppercase text-[#EA580C] font-semibold">
              INBOX PENGUNJUNG
            </div>
            <h2 className="font-display text-xl font-bold text-[#111111]">
              Pesan Masuk dari Contact Us ({contacts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={fetchContactMessages}
            className="px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-orange-50 text-[#111111] hover:text-[#EA580C] font-mono-tech text-xs font-semibold transition-all"
          >
            {loadingContacts ? 'Memuat...' : 'Refresh Pesan'}
          </button>
        </div>

        {contacts.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 text-center text-xs text-zinc-500 font-mono-tech">
            Belum ada pesan masuk dari halaman Contact Us.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 font-mono-tech text-[11px] uppercase text-zinc-500">
                  <th className="py-2.5 pr-3">Pengirim</th>
                  <th className="py-2.5 px-3">Kontak</th>
                  <th className="py-2.5 px-3">Pesan</th>
                  <th className="py-2.5 pl-3 text-right">Waktu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-sm">
                {contacts.map((c) => (
                  <tr key={String(c.id)} className="hover:bg-orange-50/30 align-top">
                    <td className="py-3 pr-3 font-semibold text-[#111111] whitespace-nowrap">{c.name}</td>
                    <td className="py-3 px-3 font-mono-tech text-xs text-zinc-700">
                      <div>{c.email || '-'}</div>
                      <div className="text-[#EA580C]">{c.whatsapp || '-'}</div>
                    </td>
                    <td className="py-3 px-3 text-xs text-zinc-800 max-w-md">{c.message}</td>
                    <td className="py-3 pl-3 text-right font-mono-tech text-[11px] text-zinc-500 whitespace-nowrap">
                      {c.created_at ? c.created_at.slice(0, 16).replace('T', ' ') : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}