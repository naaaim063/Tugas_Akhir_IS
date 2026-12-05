'use client';

import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Lock,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Package,
  Plus,
  PlusCircle,
  Search,
  ShieldCheck,
  Trash2,
  TrendingUp,
  User,
  Warehouse,
  X
} from 'lucide-react';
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

const TOTAL_WAREHOUSE_CAPACITY = 2000;

const ZONES = [
  { code: 'ZN-A', name: 'Cold-Chain Vault', temp: '-18.4°C', maxCap: 600 },
  { code: 'ZN-B', name: 'High-Bay Racking', temp: '21.0°C', maxCap: 900 },
  { code: 'ZN-C', name: 'Cross-Dock Express', temp: '22.5°C', maxCap: 500 }
];

const INITIAL_ITEMS = [
  {
    id: 'itm-1',
    sku: 'GDG-ELK-01',
    name: 'Panel Surya Monocrystalline 550W',
    category: 'Elektronik & Energi',
    zone: 'ZN-B',
    qty: 320,
    unit: 'Palet',
    illustration: 'rack',
    updatedAt: '05 Des 2026, 09:15'
  },
  {
    id: 'itm-2',
    sku: 'GDG-FRM-02',
    name: 'Vaksin & Reagen Medis Cold-Box',
    category: 'Farmasi Cold-Chain',
    zone: 'ZN-A',
    qty: 240,
    unit: 'Palet',
    illustration: 'cold',
    updatedAt: '05 Des 2026, 10:40'
  },
  {
    id: 'itm-3',
    sku: 'GDG-MCN-03',
    name: 'Unit Motor Servo & Konveyor Otomatis',
    category: 'Mesin Industri',
    zone: 'ZN-B',
    qty: 185,
    unit: 'Palet',
    illustration: 'agv',
    updatedAt: '05 Des 2026, 11:20'
  },
  {
    id: 'itm-4',
    sku: 'GDG-IOT-04',
    name: 'Gateway Sensor RFID & Smart Pallet',
    category: 'Perangkat IoT',
    zone: 'ZN-C',
    qty: 140,
    unit: 'Palet',
    illustration: 'iot',
    updatedAt: '05 Des 2026, 13:05'
  },
  {
    id: 'itm-5',
    sku: 'GDG-FNB-05',
    name: 'Bahan Baku Pangan Beku Ekspor',
    category: 'Farmasi Cold-Chain',
    zone: 'ZN-A',
    qty: 210,
    unit: 'Palet',
    illustration: 'cold',
    updatedAt: '05 Des 2026, 14:30'
  },
  {
    id: 'itm-6',
    sku: 'GDG-LOG-06',
    name: 'Karton Kemasan Heavy-Duty Export',
    category: 'Material Logistik',
    zone: 'ZN-C',
    qty: 165,
    unit: 'Palet',
    illustration: 'rack',
    updatedAt: '05 Des 2026, 16:10'
  }
];

const INITIAL_INBOUND_LOGS = [
  { id: 'INB-401', sku: 'GDG-LOG-06', itemName: 'Karton Kemasan Heavy-Duty Export', zone: 'ZN-C', qty: 65, type: 'Masuk', timestamp: '05 Des, 16:10', actor: 'Admin Sistem' },
  { id: 'INB-400', sku: 'GDG-FNB-05', itemName: 'Bahan Baku Pangan Beku Ekspor', zone: 'ZN-A', qty: 90, type: 'Masuk', timestamp: '05 Des, 14:30', actor: 'Admin Sistem' },
  { id: 'INB-399', sku: 'GDG-IOT-04', itemName: 'Gateway Sensor RFID & Smart Pallet', zone: 'ZN-C', qty: 40, type: 'Masuk', timestamp: '05 Des, 13:05', actor: 'Admin Sistem' },
  { id: 'INB-398', sku: 'GDG-MCN-03', itemName: 'Unit Motor Servo & Konveyor Otomatis', zone: 'ZN-B', qty: 55, type: 'Masuk', timestamp: '05 Des, 11:20', actor: 'Admin Sistem' }
];

const BASE_CHART_SERIES = [
  { day: 'Sen', masuk: 140, keluar: 95 },
  { day: 'Sel', masuk: 185, keluar: 120 },
  { day: 'Rab', masuk: 160, keluar: 145 },
  { day: 'Kam', masuk: 210, keluar: 130 },
  { day: 'Jum', masuk: 195, keluar: 160 },
  { day: 'Sab', masuk: 250, keluar: 110 }
];

function ItemIllustration({ type }: { type: string }) {
  if (type === 'rack') {
    return (
      <svg className="w-24 h-24 relative z-10" viewBox="0 0 120 120" fill="none">
        <path d="M20 95V25M55 95V25M95 95V25" stroke="#09142B" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 40H95M20 65H95M20 90H95" stroke="#2563EB" strokeWidth="3" />
        <rect x="26" y="26" width="22" height="12" rx="2" fill="#2563EB" />
        <rect x="62" y="26" width="26" height="12" rx="2" fill="#09142B" />
        <rect x="26" y="51" width="24" height="12" rx="2" fill="#60A5FA" />
        <rect x="62" y="51" width="24" height="12" rx="2" fill="#2563EB" />
        <rect x="26" y="76" width="26" height="12" rx="2" fill="#09142B" />
      </svg>
    );
  }
  if (type === 'cold') {
    return (
      <svg className="w-24 h-24 relative z-10" viewBox="0 0 120 120" fill="none">
        <path d="M25 35L60 18L95 35V82L60 100L25 82V35Z" fill="#FFFFFF" stroke="#09142B" strokeWidth="2.5" />
        <path d="M60 18V100M25 35L60 52L95 35" stroke="#2563EB" strokeWidth="2.5" />
        <circle cx="60" cy="60" r="14" fill="#EEF4FF" stroke="#2563EB" strokeWidth="2" />
        <path d="M60 50V70M51 55L69 65M69 55L51 65" stroke="#09142B" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'agv') {
    return (
      <svg className="w-24 h-24 relative z-10" viewBox="0 0 120 120" fill="none">
        <rect x="22" y="64" width="76" height="24" rx="6" fill="#09142B" />
        <rect x="30" y="42" width="60" height="22" rx="4" fill="#2563EB" />
        <rect x="38" y="26" width="44" height="16" rx="2" fill="#FFFFFF" stroke="#09142B" strokeWidth="2" />
        <circle cx="38" cy="90" r="8" fill="#60A5FA" stroke="#09142B" strokeWidth="2" />
        <circle cx="82" cy="90" r="8" fill="#60A5FA" stroke="#09142B" strokeWidth="2" />
        <path d="M52 53H68" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg className="w-24 h-24 relative z-10" viewBox="0 0 120 120" fill="none">
      <rect x="30" y="26" width="12" height="72" rx="3" fill="#09142B" />
      <rect x="78" y="26" width="12" height="72" rx="3" fill="#09142B" />
      <path d="M30 26H90" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" />
      <path d="M48 56C54 49 66 49 72 56" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M53 64C57 60 63 60 67 64" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="60" cy="73" r="4" fill="#09142B" />
    </svg>
  );
}

export default function WarehouseDashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [userRole, setUserRole] = useState('guest');
  const [userName, setUserName] = useState('Pengunjung');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '', error: '' });

  const [items, setItems] = useState(INITIAL_ITEMS);
  const [inboundLogs, setInboundLogs] = useState(INITIAL_INBOUND_LOGS);
  const [todayAddedQty, setTodayAddedQty] = useState(250);
  const [todayRemovedQty, setTodayRemovedQty] = useState(110);

  const [itemSearch, setItemSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedZoneFilter, setSelectedZoneFilter] = useState('ALL');

  const [newItemForm, setNewItemForm] = useState({
    name: '',
    sku: '',
    category: 'Elektronik & Energi',
    zone: 'ZN-B',
    qty: 25,
    illustration: 'rack'
  });
  const [adminAdjustQty, setAdminAdjustQty] = useState<Record<string, string>>({});

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    whatsapp: '',
    message: ''
  });
  const [modal, setModal] = useState({ open: false, tag: '', title: '', body: '' });

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalOccupied = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const remainingCapacity = Math.max(0, TOTAL_WAREHOUSE_CAPACITY - totalOccupied);
  const occupancyPct = Math.min(100, Math.round((totalOccupied / TOTAL_WAREHOUSE_CAPACITY) * 100));

  const zoneStats = useMemo(() => {
    return ZONES.map((z) => {
      const used = items
        .filter((i) => i.zone === z.code)
        .reduce((sum, i) => sum + i.qty, 0);
      const pct = Math.min(100, Math.round((used / z.maxCap) * 100));
      return { ...z, used, pct };
    });
  }, [items]);

  const totalInboundCount = useMemo(
    () => inboundLogs.filter((l) => l.type === 'Masuk').reduce((sum, l) => sum + l.qty, 0),
    [inboundLogs]
  );

  const liveChartData = useMemo(() => {
    return [
      ...BASE_CHART_SERIES,
      { day: 'Hari Ini', masuk: todayAddedQty, keluar: todayRemovedQty }
    ];
  }, [todayAddedQty, todayRemovedQty]);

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

  const formatTimeNow = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `Hari Ini, ${hh}:${mm}`;
  };

  const navigateTo = (page: string) => {
    if (page === 'admin' && userRole !== 'admin') {
      setLoginModalOpen(true);
      return;
    }
    setCurrentPage(page);
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLoginSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = loginForm.email.trim().toLowerCase();
    const pass = loginForm.password;
    if (email === 'admin@arcvault.id' && pass === 'admin123') {
      setUserRole('admin');
      setUserName('Admin Gudang');
      setLoginModalOpen(false);
      setLoginForm({ email: '', password: '', error: '' });
      setCurrentPage('admin');
    } else if (email === 'user@arcvault.id' && pass === 'user123') {
      setUserRole('user');
      setUserName('Rizky Pratama');
      setLoginModalOpen(false);
      setLoginForm({ email: '', password: '', error: '' });
    } else {
      setLoginForm((prev) => ({
        ...prev,
        error: 'Kredensial tidak cocok. Gunakan akun demo Admin atau User Biasa.'
      }));
    }
  };

  const quickDemoLogin = (role: string) => {
    if (role === 'admin') {
      setUserRole('admin');
      setUserName('Admin Gudang');
      setLoginModalOpen(false);
      setLoginForm({ email: '', password: '', error: '' });
      setCurrentPage('admin');
    } else {
      setUserRole('user');
      setUserName('Rizky Pratama');
      setLoginModalOpen(false);
      setLoginForm({ email: '', password: '', error: '' });
      if (currentPage === 'admin') setCurrentPage('home');
    }
  };

  const handleLogout = () => {
    setUserRole('guest');
    setUserName('Pengunjung');
    if (currentPage === 'admin') {
      setCurrentPage('home');
    }
  };

  const handleAddNewItem = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const qtyNum = Number(newItemForm.qty) || 0;
    if (!newItemForm.name.trim() || qtyNum <= 0) return;

    if (totalOccupied + qtyNum > TOTAL_WAREHOUSE_CAPACITY) {
      setModal({
        open: true,
        tag: 'KAPASITAS PENUH',
        title: 'Melebihi Kapasitas Gudang',
        body: `Sisa kapasitas gudang saat ini hanya ${remainingCapacity} palet.`
      });
      return;
    }

    const skuCode =
      newItemForm.sku.trim().toUpperCase() ||
      `GDG-${Math.floor(100 + Math.random() * 899)}`;
    const newId = `itm-${Date.now()}`;
    const timeLabel = formatTimeNow();

    setItems((prev) => [
      {
        id: newId,
        sku: skuCode,
        name: newItemForm.name.trim(),
        category: newItemForm.category,
        zone: newItemForm.zone,
        qty: qtyNum,
        unit: 'Palet',
        illustration: newItemForm.illustration,
        updatedAt: timeLabel
      },
      ...prev
    ]);

    setInboundLogs((prev) => [
      {
        id: `INB-${402 + prev.length}`,
        sku: skuCode,
        itemName: newItemForm.name.trim(),
        zone: newItemForm.zone,
        qty: qtyNum,
        type: 'Masuk',
        timestamp: timeLabel,
        actor: userName
      },
      ...prev
    ]);

    setTodayAddedQty((v) => v + qtyNum);
    setNewItemForm({
      name: '',
      sku: '',
      category: 'Elektronik & Energi',
      zone: 'ZN-B',
      qty: 25,
      illustration: 'rack'
    });
  };

  const handleAdjustStock = (itemId: string, delta: number) => {
    const target = items.find((i) => i.id === itemId);
    if (!target) return;

    const amount = Number(adminAdjustQty[itemId] || 10);
    const change = delta > 0 ? amount : -amount;

    if (change > 0 && totalOccupied + change > TOTAL_WAREHOUSE_CAPACITY) {
      setModal({
        open: true,
        tag: 'KAPASITAS PENUH',
        title: 'Kapasitas Tidak Mencukupi',
        body: `Penambahan ${change} palet melebihi batas maksimal ${TOTAL_WAREHOUSE_CAPACITY} palet.`
      });
      return;
    }

    const nextQty = Math.max(0, target.qty + change);
    const actualChange = nextQty - target.qty;
    if (actualChange === 0) return;

    const timeLabel = formatTimeNow();

    setItems((prev) =>
      prev.map((i) =>
        i.id === itemId ? { ...i, qty: nextQty, updatedAt: timeLabel } : i
      )
    );

    if (actualChange > 0) {
      setInboundLogs((prev) => [
        {
          id: `INB-${402 + prev.length}`,
          sku: target.sku,
          itemName: target.name,
          zone: target.zone,
          qty: actualChange,
          type: 'Masuk',
          timestamp: timeLabel,
          actor: userName
        },
        ...prev
      ]);
      setTodayAddedQty((v) => v + actualChange);
    } else {
      const removed = Math.abs(actualChange);
      setInboundLogs((prev) => [
        {
          id: `OUT-${402 + prev.length}`,
          sku: target.sku,
          itemName: target.name,
          zone: target.zone,
          qty: removed,
          type: 'Keluar',
          timestamp: timeLabel,
          actor: userName
        },
        ...prev
      ]);
      setTodayRemovedQty((v) => v + removed);
    }
  };

  const handleDeleteItem = (itemId: string) => {
    const target = items.find((i) => i.id === itemId);
    if (!target) return;
    const timeLabel = formatTimeNow();
    setItems((prev) => prev.filter((i) => i.id !== itemId));
    if (target.qty > 0) {
      setInboundLogs((prev) => [
        {
          id: `OUT-${402 + prev.length}`,
          sku: target.sku,
          itemName: `${target.name} (Dihapus)`,
          zone: target.zone,
          qty: target.qty,
          type: 'Keluar',
          timestamp: timeLabel,
          actor: userName
        },
        ...prev
      ]);
      setTodayRemovedQty((v) => v + target.qty);
    }
  };

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setModal({
      open: true,
      tag: 'PESAN TERKIRIM',
      title: 'Terima Kasih Telah Menghubungi Kami',
      body: `Halo ${contactForm.name}, pesan Anda telah diteruskan ke tim operasional ArcVault. Kami akan membalas melalui email (${contactForm.email}) atau WhatsApp (${contactForm.whatsapp || '-'}) dalam 1x24 jam.`
    });
    setContactForm({ name: '', email: '', whatsapp: '', message: '' });
  };

  const navTabs = [
    { id: 'home', label: 'Home', code: '01' },
    { id: 'products', label: 'Our Product', code: '02' },
    { id: 'contact', label: 'Contact Us', code: '03' }
  ];

  return (
    <div suppressHydrationWarning className="min-h-screen flex flex-col bg-[#F6F9FF] text-[#09142B] font-sans-ui bg-blueprint antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-sans-ui { font-family: 'Plus Jakarta Sans', sans-serif; }
        .font-mono-tech { font-family: 'JetBrains Mono', monospace; }
        .font-serif-accent { font-family: 'Instrument Serif', serif; }
        .bg-blueprint {
          background-image:
            linear-gradient(to right, rgba(37, 99, 235, 0.07) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(37, 99, 235, 0.07) 1px, transparent 1px);
          background-size: 36px 36px;
        }
        .bg-blueprint-dark {
          background-image:
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 28px 28px;
        }
        .arch-card {
          position: relative;
          border: 1px solid #D8E4FF;
          box-shadow: 0 10px 30px -12px rgba(9, 20, 43, 0.08);
        }
        .arch-card::before, .arch-card::after {
          content: '+';
          position: absolute;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: #93B4FF;
          line-height: 1;
          pointer-events: none;
        }
        .arch-card::before { top: 8px; left: 10px; }
        .arch-card::after { bottom: 8px; right: 10px; }
        .offset-cobalt-shadow { box-shadow: 8px 8px 0px #2563EB; }
      `}</style>

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
            <button onClick={() => navigateTo('home')} className="flex items-center gap-3 text-left group">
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
                  onClick={() => navigateTo(tab.id)}
                  className={`px-4 lg:px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                    currentPage === tab.id
                      ? 'bg-[#09142B] text-white shadow-sm'
                      : 'text-[#0F2147] hover:text-[#2563EB]'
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
                  onClick={() => navigateTo('admin')}
                  className={`px-4 lg:px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                    currentPage === 'admin'
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-[#1D4ED8] hover:bg-blue-100'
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
                    onClick={() => setLoginModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#09142B] hover:bg-[#2563EB] text-white font-display font-semibold text-xs sm:text-sm transition-all shadow-sm"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Login</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="hidden sm:flex items-center gap-2 bg-white border border-blue-200 rounded-xl px-3 py-1.5">
                    <span className={`w-2 h-2 rounded-full ${userRole === 'admin' ? 'bg-[#2563EB] animate-pulse' : 'bg-emerald-500'}`} />
                    <span className="font-mono-tech text-xs font-semibold text-[#09142B]">{userName}</span>
                    <span className="font-mono-tech text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#EEF4FF] text-[#2563EB]">
                      {userRole}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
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
                  onClick={() => navigateTo(tab.id)}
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
                  onClick={() => navigateTo('admin')}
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

      {/* MAIN */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {currentPage === 'home' && (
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
                  untuk memantau ketersediaan stok, mencatat barang masuk secara real-time, serta mengukur kapasitas
                  ruang penyimpanan di setiap zona rak secara akurat.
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
                    <strong>pengelola gudang (Admin)</strong> secara rapi. Pengunjung maupun mitra dapat langsung
                    memantau apa saja yang tersimpan di gudang tanpa harus login, sementara Admin memiliki panel khusus
                    untuk memperbarui stok secara instan.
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
                      Halaman <strong>Our Product</strong> menampilkan seluruh jenis barang di gudang, riwayat barang
                      masuk, serta sisa kapasitas ruang penyimpanan secara langsung.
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
                      Masuk sebagai <strong>Admin</strong> melalui tombol Login di menu atas untuk menambah atau
                      mengurangi barang. Grafik barang masuk dan kapasitas terisi akan otomatis ikut berubah.
                    </p>
                  </div>
                  <button
                    onClick={() => (userRole === 'admin' ? navigateTo('admin') : setLoginModalOpen(true))}
                    className="mt-4 font-mono-tech text-xs font-semibold text-[#09142B] flex items-center gap-1 hover:underline"
                  >
                    <span>{userRole === 'admin' ? 'Buka Panel Admin' : 'Login Sebagai Admin'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {currentPage === 'products' && (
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
                      onClick={() => setSelectedZoneFilter((prev) => (prev === z.code ? 'ALL' : z.code))}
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
                        <div className="absolute inset-0 bg-blueprint opacity-60" />
                        <ItemIllustration type={item.illustration} />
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
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            log.type === 'Masuk' ? 'bg-blue-100 text-[#1D4ED8]' : 'bg-[#09142B] text-white'
                          }`}>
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
        )}

        {currentPage === 'contact' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-[#09142B] bg-blueprint-dark text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between offset-cobalt-shadow">
              <div className="space-y-4">
                <span className="font-mono-tech text-xs uppercase tracking-widest text-[#60A5FA]">HUBUNGI KAMI</span>
                <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                  Saluran komunikasi{' '}
                  <span className="font-serif-accent italic font-normal text-blue-300">resmi</span> gudang.
                </h1>
                <p className="text-sm text-blue-100/80 leading-relaxed">
                  Butuh informasi ketersediaan rak, jadwal pengiriman armada, atau konsultasi penyimpanan? Hubungi tim
                  kami langsung melalui kanal di bawah ini.
                </p>

                <div className="rounded-2xl overflow-hidden border border-white/15 bg-white mt-3">
                  <img
                    src="/images/warehouse-hub.jpg"
                    alt="Ilustrasi pusat distribusi dan pengiriman"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </div>

              <div className="space-y-3 mt-6">
                <a
                  href="https://wa.me/6281290004410"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-[#0F2147] border border-white/10 hover:border-[#60A5FA] transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-mono-tech text-[10px] text-blue-300 uppercase">WhatsApp Operasional</div>
                      <div className="font-display font-semibold text-sm">+62 812-9000-4410</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-blue-300" />
                </a>

                <a
                  href="mailto:ops@arcvault-gudang.id"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-[#0F2147] border border-white/10 hover:border-[#60A5FA] transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center">
                      <Mail className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-mono-tech text-[10px] text-blue-300 uppercase">Email Resmi</div>
                      <div className="font-display font-semibold text-sm">ops@arcvault-gudang.id</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-blue-300" />
                </a>

                <div className="p-3.5 rounded-2xl bg-[#0F2147] border border-white/10 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#60A5FA]" />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] text-blue-300 uppercase">Lokasi Gudang Utama</div>
                    <div className="text-xs text-blue-100">Kawasan Industri Marunda Blok B2, Jakarta Utara</div>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="font-mono-tech text-[10px] uppercase text-blue-300 mb-2">Media Sosial Resmi</div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#0F2147] border border-white/10 hover:border-blue-400 text-xs font-medium"
                    >
                      <svg className="w-4 h-4 text-[#60A5FA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                      className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#0F2147] border border-white/10 hover:border-blue-400 text-xs font-medium"
                    >
                      <svg className="w-4 h-4 text-[#60A5FA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#2563EB]">
                    KIRIM PESAN LANGSUNG
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#09142B] mt-1">
                    Formulir Pertanyaan &amp; Kunjungan Gudang
                  </h2>
                  <p className="text-xs text-[#0F2147]/70 mt-1">
                    Jam Operasional: Senin – Sabtu, 07:00 – 21:00 WIB (Akses Dok 24 Jam untuk Mitra).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono-tech text-xs uppercase text-[#0F2147] mb-1.5">Nama Lengkap</label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Budi Santoso"
                      className="w-full px-4 py-3 rounded-xl bg-[#EEF4FF]/40 border border-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono-tech text-xs uppercase text-[#0F2147] mb-1.5">Nomor WhatsApp</label>
                    <input
                      type="tel"
                      required
                      value={contactForm.whatsapp}
                      onChange={(e) => setContactForm((p) => ({ ...p, whatsapp: e.target.value }))}
                      placeholder="0812-xxxx-xxxx"
                      className="w-full px-4 py-3 rounded-xl bg-[#EEF4FF]/40 border border-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono-tech text-xs uppercase text-[#0F2147] mb-1.5">Alamat Email</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="budi@perusahaan.co.id"
                    className="w-full px-4 py-3 rounded-xl bg-[#EEF4FF]/40 border border-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-xs uppercase text-[#0F2147] mb-1.5">Kebutuhan / Pesan</label>
                  <textarea
                    rows={5}
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Tuliskan kebutuhan ruang penyimpanan, jenis barang, atau jadwal kunjungan..."
                    className="w-full px-4 py-3 rounded-xl bg-[#EEF4FF]/40 border border-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="font-mono-tech text-xs text-[#0F2147]/70">
                    Respon rata-rata: <span className="text-[#2563EB] font-semibold">&lt; 30 Menit</span>
                  </div>
                  <button
                    type="submit"
                    className="px-7 py-3.5 rounded-xl bg-[#09142B] hover:bg-[#2563EB] text-white font-display font-semibold text-sm transition-all offset-cobalt-shadow"
                  >
                    Kirim Pesan Sekarang
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}

        {currentPage === 'admin' && userRole === 'admin' && (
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

                <form onSubmit={handleAddNewItem} className="space-y-3.5">
                  <div>
                    <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Nama Barang</label>
                    <input
                      type="text"
                      required
                      value={newItemForm.name}
                      onChange={(e) => setNewItemForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Contoh: Baterai Lithium Rack 48V"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/50 border border-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Kode SKU</label>
                      <input
                        type="text"
                        value={newItemForm.sku}
                        onChange={(e) => setNewItemForm((p) => ({ ...p, sku: e.target.value }))}
                        placeholder="GDG-BAT-07"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/50 border border-blue-200 font-mono-tech text-xs focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Jumlah (Palet)</label>
                      <input
                        type="number"
                        min="1"
                        max={remainingCapacity || 1}
                        required
                        value={newItemForm.qty}
                        onChange={(e) => setNewItemForm((p) => ({ ...p, qty: Number(e.target.value) }))}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/50 border border-blue-200 font-mono-tech text-xs focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Zona</label>
                      <select
                        value={newItemForm.zone}
                        onChange={(e) => setNewItemForm((p) => ({ ...p, zone: e.target.value }))}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#EEF4FF]/50 border border-blue-200 font-mono-tech text-xs"
                      >
                        {ZONES.map((z) => (
                          <option key={z.code} value={z.code}>{z.code}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Ikon</label>
                      <select
                        value={newItemForm.illustration}
                        onChange={(e) => setNewItemForm((p) => ({ ...p, illustration: e.target.value }))}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#EEF4FF]/50 border border-blue-200 text-xs"
                      >
                        <option value="rack">Rak / Palet</option>
                        <option value="cold">Cold Storage</option>
                        <option value="agv">Mesin / AGV</option>
                        <option value="iot">Sensor / IoT</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Kategori</label>
                    <select
                      value={newItemForm.category}
                      onChange={(e) => setNewItemForm((p) => ({ ...p, category: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/50 border border-blue-200 text-xs"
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
                    className="w-full py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-display font-semibold text-sm transition-all flex items-center justify-center gap-2"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Simpan &amp; Catat Barang Masuk</span>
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
                        <th className="py-2.5 pr-3">Barang</th>
                        <th className="py-2.5 px-3">Zona</th>
                        <th className="py-2.5 px-3">Stok Saat Ini</th>
                        <th className="py-2.5 px-3">Langkah (+/-)</th>
                        <th className="py-2.5 pl-3 text-right">Aksi Cepat</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-blue-50 text-sm">
                      {items.map((item) => (
                        <tr key={item.id} className="hover:bg-[#EEF4FF]/30">
                          <td className="py-3 pr-3">
                            <div className="font-semibold text-[#09142B]">{item.name}</div>
                            <div className="font-mono-tech text-[10px] text-[#2563EB]">{item.sku}</div>
                          </td>
                          <td className="py-3 px-3">
                            <span className="font-mono-tech text-xs px-2 py-0.5 rounded bg-[#09142B] text-white">{item.zone}</span>
                          </td>
                          <td className="py-3 px-3 font-mono-tech text-sm font-bold text-[#09142B]">{item.qty} PLT</td>
                          <td className="py-3 px-3">
                            <input
                              type="number"
                              min="1"
                              max="500"
                              value={adminAdjustQty[item.id] ?? 10}
                              onChange={(e) => setAdminAdjustQty((prev) => ({ ...prev, [item.id]: e.target.value }))}
                              className="w-16 px-2 py-1 rounded-lg border border-blue-200 font-mono-tech text-xs text-center"
                            />
                          </td>
                          <td className="py-3 pl-3">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleAdjustStock(item.id, -1)}
                                className="p-1.5 rounded-lg bg-[#EEF4FF] hover:bg-blue-200 text-[#09142B]"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleAdjustStock(item.id, 1)}
                                className="p-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteItem(item.id)}
                                className="p-1.5 rounded-lg bg-white border border-blue-200 hover:bg-red-50 text-red-600 ml-1"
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
        )}
      </main>

      {/* LOGIN MODAL */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050D1F]/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 arch-card offset-cobalt-shadow space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#09142B] text-white flex items-center justify-center">
                  <Lock className="w-5 h-5 text-[#60A5FA]" />
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] uppercase text-[#2563EB]">AUTENTIKASI PORTAL</div>
                  <h3 className="font-display text-xl font-bold text-[#09142B]">Masuk ke Akun</h3>
                </div>
              </div>
              <button onClick={() => setLoginModalOpen(false)} className="p-2 rounded-xl hover:bg-[#EEF4FF] text-[#09142B]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-3.5">
              <div>
                <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={loginForm.email}
                  onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value, error: '' }))}
                  placeholder="admin@arcvault.id"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/40 border border-blue-200 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={loginForm.password}
                  onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value, error: '' }))}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/40 border border-blue-200 text-sm"
                />
              </div>
              {loginForm.error && (
                <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                  {loginForm.error}
                </div>
              )}
              <button type="submit" className="w-full py-2.5 rounded-xl bg-[#09142B] hover:bg-[#2563EB] text-white font-display font-semibold text-sm">
                Masuk
              </button>
            </form>

            <div className="pt-3 border-t border-blue-100 grid grid-cols-2 gap-2.5">
              <button type="button" onClick={() => quickDemoLogin('admin')} className="p-2.5 rounded-xl bg-[#EEF4FF] border border-blue-200 text-left">
                <div className="font-display font-bold text-xs text-[#1D4ED8]">Masuk Admin</div>
                <div className="font-mono-tech text-[10px] text-[#0F2147]/70">admin@arcvault.id</div>
              </button>
              <button type="button" onClick={() => quickDemoLogin('user')} className="p-2.5 rounded-xl bg-white border border-blue-200 text-left">
                <div className="font-display font-bold text-xs text-[#09142B]">User Biasa</div>
                <div className="font-mono-tech text-[10px] text-[#0F2147]/70">user@arcvault.id</div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NOTIFICATION MODAL */}
      {modal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050D1F]/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 arch-card offset-cobalt-shadow space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="font-mono-tech text-[11px] uppercase text-[#2563EB]">{modal.tag}</div>
              <h3 className="font-display text-xl font-bold text-[#09142B] mt-1">{modal.title}</h3>
              <p className="text-sm text-[#0F2147]/80 mt-2 leading-relaxed">{modal.body}</p>
            </div>
            <button onClick={() => setModal((prev) => ({ ...prev, open: false }))} className="w-full py-2.5 rounded-xl bg-[#09142B] text-white font-display font-semibold text-sm">
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-blue-100 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#0F2147]/70">
          <div className="flex items-center gap-2 font-mono-tech">
            <Package className="w-4 h-4 text-[#2563EB]" />
            <span className="font-bold text-[#09142B]">ARCVAULT GUDANG</span>
            <span>//</span>
            <span>Manajemen Inventaris &amp; Kapasitas Gudang</span>
          </div>
          <div className="flex items-center gap-5 font-medium">
            <button onClick={() => navigateTo('home')} className="hover:text-[#2563EB]">Home</button>
            <button onClick={() => navigateTo('products')} className="hover:text-[#2563EB]">Our Product</button>
            <button onClick={() => navigateTo('contact')} className="hover:text-[#2563EB]">Contact Us</button>
          </div>
        </div>
      </footer>
    </div>
  );
}