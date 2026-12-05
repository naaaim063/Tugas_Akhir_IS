'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';
import {
  UserRole,
  PageRoute,
  WarehouseItem,
  InboundLog,
  ModalNotification,
  IllustrationType
} from '../types/warehouse';
import {
  TOTAL_WAREHOUSE_CAPACITY,
  ZONES,
  INITIAL_ITEMS,
  INITIAL_INBOUND_LOGS,
  BASE_CHART_SERIES
} from '../data/mockWarehouse';

interface WarehouseContextType {
  currentPage: PageRoute;
  navigateTo: (page: PageRoute) => void;
  userRole: UserRole;
  userName: string;
  loginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  loginWithCredentials: (email: string, password: string) => { success: boolean; error?: string };
  loginAsDemo: (role: 'admin' | 'user') => void;
  logoutUser: () => void;
  items: WarehouseItem[];
  inboundLogs: InboundLog[];
  totalOccupied: number;
  remainingCapacity: number;
  occupancyPct: number;
  zoneStats: Array<{ code: string; name: string; temp: string; maxCap: number; used: number; pct: number }>;
  totalInboundCount: number;
  liveChartData: Array<{ day: string; masuk: number; keluar: number }>;
  addNewItem: (data: {
    name: string;
    sku: string;
    category: string;
    zone: string;
    qty: number;
    illustration: IllustrationType;
  }) => void;
  increaseItemStock: (itemId: string, amount: number) => void;
  decreaseItemStock: (itemId: string, amount: number) => void;
  removeItem: (itemId: string) => void;
  modal: ModalNotification;
  showNotification: (tag: string, title: string, body: string) => void;
  closeNotification: () => void;
}

const WarehouseContext = createContext<WarehouseContextType | undefined>(undefined);

export function WarehouseProvider({ children }: { children: React.ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [userRole, setUserRole] = useState<UserRole>('guest');
  const [userName, setUserName] = useState<string>('Pengunjung');
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);

  const [items, setItems] = useState<WarehouseItem[]>(INITIAL_ITEMS);
  const [inboundLogs, setInboundLogs] = useState<InboundLog[]>(INITIAL_INBOUND_LOGS);
  const [todayAddedQty, setTodayAddedQty] = useState<number>(250);
  const [todayRemovedQty, setTodayRemovedQty] = useState<number>(110);

  const [modal, setModal] = useState<ModalNotification>({
    open: false,
    tag: '',
    title: '',
    body: ''
  });

  const getCurrentTimestamp = (): string => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `Hari Ini, ${hh}:${mm}`;
  };

  const totalOccupied = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const remainingCapacity = Math.max(0, TOTAL_WAREHOUSE_CAPACITY - totalOccupied);
  const occupancyPct = Math.min(100, Math.round((totalOccupied / TOTAL_WAREHOUSE_CAPACITY) * 100));

  const zoneStats = useMemo(() => {
    return ZONES.map((z) => {
      const used = items.filter((i) => i.zone === z.code).reduce((sum, i) => sum + i.qty, 0);
      const pct = Math.min(100, Math.round((used / z.maxCap) * 100));
      return { ...z, used, pct };
    });
  }, [items]);

  const totalInboundCount = useMemo(
    () => inboundLogs.filter((l) => l.type === 'Masuk').reduce((sum, l) => sum + l.qty, 0),
    [inboundLogs]
  );

  const liveChartData = useMemo(
    () => [...BASE_CHART_SERIES, { day: 'Hari Ini', masuk: todayAddedQty, keluar: todayRemovedQty }],
    [todayAddedQty, todayRemovedQty]
  );

  const showNotification = (tag: string, title: string, body: string) => {
    setModal({ open: true, tag, title, body });
  };

  const closeNotification = () => {
    setModal((prev) => ({ ...prev, open: false }));
  };

  const navigateTo = (page: PageRoute) => {
    if (page === 'admin' && userRole !== 'admin') {
      setLoginModalOpen(true);
      return;
    }
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openLoginModal = () => setLoginModalOpen(true);
  const closeLoginModal = () => setLoginModalOpen(false);

  const loginWithCredentials = (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail === 'admin@arcvault.id' && password === 'admin123') {
      setUserRole('admin');
      setUserName('Admin Gudang');
      setLoginModalOpen(false);
      setCurrentPage('admin');
      return { success: true };
    }
    if (cleanEmail === 'user@arcvault.id' && password === 'user123') {
      setUserRole('user');
      setUserName('Rizky Pratama');
      setLoginModalOpen(false);
      return { success: true };
    }
    return {
      success: false,
      error: 'Kredensial tidak cocok. Gunakan akun demo Admin atau User Biasa.'
    };
  };

  const loginAsDemo = (role: 'admin' | 'user') => {
    if (role === 'admin') {
      setUserRole('admin');
      setUserName('Admin Gudang');
      setLoginModalOpen(false);
      setCurrentPage('admin');
    } else {
      setUserRole('user');
      setUserName('Rizky Pratama');
      setLoginModalOpen(false);
      if (currentPage === 'admin') setCurrentPage('home');
    }
  };

  const logoutUser = () => {
    setUserRole('guest');
    setUserName('Pengunjung');
    if (currentPage === 'admin') setCurrentPage('home');
  };

  const appendLog = (sku: string, itemName: string, zone: string, qty: number, type: 'Masuk' | 'Keluar') => {
    const prefix = type === 'Masuk' ? 'INB' : 'OUT';
    const timeLabel = getCurrentTimestamp();
    setInboundLogs((prev) => [
      {
        id: `${prefix}-${402 + prev.length}`,
        sku,
        itemName,
        zone,
        qty,
        type,
        timestamp: timeLabel,
        actor: userName
      },
      ...prev
    ]);
  };

  const addNewItem = (data: {
    name: string;
    sku: string;
    category: string;
    zone: string;
    qty: number;
    illustration: IllustrationType;
  }) => {
    if (!data.name.trim() || data.qty <= 0) return;

    if (totalOccupied + data.qty > TOTAL_WAREHOUSE_CAPACITY) {
      showNotification(
        'KAPASITAS PENUH',
        'Melebihi Kapasitas Gudang',
        `Sisa kapasitas gudang saat ini hanya ${remainingCapacity} palet.`
      );
      return;
    }

    const skuCode = data.sku.trim().toUpperCase() || `GDG-${Math.floor(100 + Math.random() * 899)}`;
    const timeLabel = getCurrentTimestamp();

    setItems((prev) => [
      {
        id: `itm-${Date.now()}`,
        sku: skuCode,
        name: data.name.trim(),
        category: data.category,
        zone: data.zone,
        qty: data.qty,
        unit: 'Palet',
        illustration: data.illustration,
        updatedAt: timeLabel
      },
      ...prev
    ]);

    appendLog(skuCode, data.name.trim(), data.zone, data.qty, 'Masuk');
    setTodayAddedQty((v) => v + data.qty);
  };

  const increaseItemStock = (itemId: string, amount: number) => {
    const target = items.find((i) => i.id === itemId);
    if (!target || amount <= 0) return;

    if (totalOccupied + amount > TOTAL_WAREHOUSE_CAPACITY) {
      showNotification(
        'KAPASITAS PENUH',
        'Kapasitas Tidak Mencukupi',
        `Penambahan ${amount} palet melebihi batas maksimal ${TOTAL_WAREHOUSE_CAPACITY} palet.`
      );
      return;
    }

    const timeLabel = getCurrentTimestamp();
    setItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, qty: i.qty + amount, updatedAt: timeLabel } : i))
    );

    appendLog(target.sku, target.name, target.zone, amount, 'Masuk');
    setTodayAddedQty((v) => v + amount);
  };

  const decreaseItemStock = (itemId: string, amount: number) => {
    const target = items.find((i) => i.id === itemId);
    if (!target || amount <= 0 || target.qty === 0) return;

    const actualRemoved = Math.min(target.qty, amount);
    const nextQty = target.qty - actualRemoved;
    const timeLabel = getCurrentTimestamp();

    setItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, qty: nextQty, updatedAt: timeLabel } : i))
    );

    appendLog(target.sku, target.name, target.zone, actualRemoved, 'Keluar');
    setTodayRemovedQty((v) => v + actualRemoved);
  };

  const removeItem = (itemId: string) => {
    const target = items.find((i) => i.id === itemId);
    if (!target) return;

    setItems((prev) => prev.filter((i) => i.id !== itemId));

    if (target.qty > 0) {
      appendLog(target.sku, `${target.name} (Dihapus)`, target.zone, target.qty, 'Keluar');
      setTodayRemovedQty((v) => v + target.qty);
    }
  };

  return (
    <WarehouseContext.Provider
      value={{
        currentPage,
        navigateTo,
        userRole,
        userName,
        loginModalOpen,
        openLoginModal,
        closeLoginModal,
        loginWithCredentials,
        loginAsDemo,
        logoutUser,
        items,
        inboundLogs,
        totalOccupied,
        remainingCapacity,
        occupancyPct,
        zoneStats,
        totalInboundCount,
        liveChartData,
        addNewItem,
        increaseItemStock,
        decreaseItemStock,
        removeItem,
        modal,
        showNotification,
        closeNotification
      }}
    >
      {children}
    </WarehouseContext.Provider>
  );
}

export function useWarehouse() {
  const context = useContext(WarehouseContext);
  if (!context) {
    throw new Error('useWarehouse harus digunakan di dalam WarehouseProvider');
  }
  return context;
}