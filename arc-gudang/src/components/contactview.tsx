'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useWarehouse } from '../context/warehousecontext';

export default function ContactView() {
  const { showNotification } = useWarehouse();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [message, setMessage] = useState('');

  const resetContactForm = () => {
    setName('');
    setEmail('');
    setWhatsapp('');
    setMessage('');
  };

  const handleSubmitContact = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    showNotification(
      'PESAN TERKIRIM',
      'Terima Kasih Telah Menghubungi Kami',
      `Halo ${name}, pesan Anda telah diteruskan ke tim operasional ArcVault. Kami akan membalas melalui email (${email}) atau WhatsApp (${whatsapp || '-'}) dalam 1x24 jam.`
    );
    resetContactForm();
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-5 bg-[#1A1A1E] bg-blueprint-dark text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between offset-orange-shadow border border-zinc-800">
        <div className="space-y-4">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[#F97316]">HUBUNGI KAMI</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
            Saluran komunikasi{' '}
            <span className="font-serif-accent italic font-normal text-[#F97316]">resmi</span> gudang.
          </h1>
          <p className="text-sm text-zinc-300 leading-relaxed">
            Butuh informasi ketersediaan rak, jadwal pengiriman armada, atau konsultasi penyimpanan? Hubungi tim kami
            langsung melalui kanal di bawah ini.
          </p>

          <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-[#121215] mt-3 p-4">
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-zinc-400 mb-2">
              <span>DISPATCH &amp; LOGISTICS HUB</span>
              <span className="text-[#F97316]">AKTIF 24/7</span>
            </div>
            <div className="text-xs text-zinc-300 leading-relaxed">
              Koordinasi penerimaan palet, jadwal truk kontainer, serta kunjungan inspeksi fasilitas gudang.
            </div>
          </div>
        </div>

        <div className="space-y-3 mt-6">
          <a
            href="https://wa.me/6281290004410"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-[#121215] border border-zinc-800 hover:border-[#F97316] transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#EA580C] flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#F97316] uppercase">WhatsApp Operasional</div>
                <div className="font-display font-semibold text-sm">+62 812-9000-4410</div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#F97316]" />
          </a>

          <a
            href="mailto:ops@arcvault-gudang.id"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-[#121215] border border-zinc-800 hover:border-[#F97316] transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#EA580C] flex items-center justify-center">
                <Mail className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#F97316] uppercase">Email Resmi</div>
                <div className="font-display font-semibold text-sm">ops@arcvault-gudang.id</div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#F97316]" />
          </a>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Kawasan+Industri+Marunda+Blok+B2,+Jakarta+Utara"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-[#121215] border border-zinc-800 hover:border-[#F97316] transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-zinc-800 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-[#F97316]" />
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#F97316] uppercase">Lokasi Gudang Utama</div>
                <div className="text-xs text-zinc-200">Kawasan Industri Marunda Blok B2, Jakarta Utara</div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#F97316] shrink-0" />
          </a>

          <div className="pt-2">
            <div className="font-mono-tech text-[10px] uppercase text-zinc-400 mb-2">Media Sosial Resmi</div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#121215] border border-zinc-800 hover:border-[#F97316] text-xs font-medium"
              >
                <svg
                  className="w-4 h-4 text-[#F97316]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>@arcvault.id</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#121215] border border-zinc-800 hover:border-[#F97316] text-xs font-medium"
              >
                <svg
                  className="w-4 h-4 text-[#F97316]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>ArcVault Logistics</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 arch-card flex flex-col justify-between">
        <form onSubmit={handleSubmitContact} className="space-y-5">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#EA580C] font-semibold">
              KIRIM PESAN LANGSUNG
            </div>
            <h2 className="font-display text-2xl font-bold text-[#111111] mt-1">
              Formulir Pertanyaan &amp; Kunjungan Gudang
            </h2>
            <p className="text-xs text-zinc-600 mt-1">
              Jam Operasional: Senin – Sabtu, 07:00 – 21:00 WIB (Akses Dok 24 Jam untuk Mitra).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono-tech text-xs uppercase text-zinc-700 mb-1.5">Nama Lengkap</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Budi Santoso"
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
              />
            </div>
            <div>
              <label className="block font-mono-tech text-xs uppercase text-zinc-700 mb-1.5">Nomor WhatsApp</label>
              <input
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="0812-xxxx-xxxx"
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono-tech text-xs uppercase text-zinc-700 mb-1.5">Alamat Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="budi@perusahaan.co.id"
              className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
            />
          </div>

          <div>
            <label className="block font-mono-tech text-xs uppercase text-zinc-700 mb-1.5">Kebutuhan / Pesan</label>
            <textarea
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan kebutuhan ruang penyimpanan, jenis barang, atau jadwal kunjungan..."
              className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-300 text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#EA580C]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="font-mono-tech text-xs text-zinc-600">
              Respon rata-rata: <span className="text-[#EA580C] font-semibold">&lt; 30 Menit</span>
            </div>
            <button
              type="submit"
              className="px-7 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-display font-semibold text-sm transition-all offset-orange-shadow"
            >
              Kirim Pesan Sekarang
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}