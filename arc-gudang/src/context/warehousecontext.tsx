'use client';

import React, { createContext, useContext, useState, useMemo, useEffect, useCallback } from 'react';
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
  INITIAL_INBOUND_LOGS,
  BASE_CHART_SERIES
} from '../data/mockWarehouse';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const TOKEN_STORAGE_KEY = 'access_token';
const USER_STORAGE_KEY = 'auth_user';

const ADMIN_USERNAME = 'arcvault';
const ADMIN_PASSWORD = '3000';

export interface AuthUser {
  username: string;
  email?: string;
  name?: string;
  role: UserRole;
}

export interface AuthSessionPayload {
  token: string;
  user?: {
    username?: string;
    email?: string;
    name?: string;
    role?: string;
  };
}

export type SyncedWarehouseItem = WarehouseItem & {
  backendId?: number;
};

type BackendItemEntry = {
  item_id: number;
  item?: {
    name?: string | null;
    jumlah?: number | null;
    kode_sku?: string | null;
    jumlah_palet?: number | null;
    zona?: string | null;
    ikon?: string | null;
    image_url?: string | null;
    kategori?: string | null;
  } | null;
};

interface WarehouseContextType {
  currentPage: PageRoute;
  navigateTo: (page: PageRoute) => void;
  userRole: UserRole;
  userName: string;
  userEmail: string | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuthSession: (session: AuthSessionPayload) => void;
  loginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  loginWithCredentials: (
    username: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  logoutUser: () => void;
  items: SyncedWarehouseItem[];
  inboundLogs: InboundLog[];
  totalOccupied: number;
  remainingCapacity: number;
  occupancyPct: number;
  zoneStats: Array<{ code: string; name: string; temp: string; maxCap: number; used: number; pct: number }>;
  totalInboundCount: number;
  liveChartData: Array<{ day: string; masuk: number; keluar: number }>;
  syncFromBackend: () => Promise<void>;
  addNewItem: (data: {
    name: string;
    sku: string;
    category: string;
    zone: string;
    qty: number;
    illustration: IllustrationType;
    imageUrl?: string | null;
    backendId?: number;
  }) => void;
  increaseItemStock: (itemId: string, amount: number) => void;
  decreaseItemStock: (itemId: string, amount: number) => void;
  removeItem: (itemId: string) => void;
  modal: ModalNotification;
  showNotification: (tag: string, title: string, body: string) => void;
  closeNotification: () => void;
}

const WarehouseContext = createContext<WarehouseContextType | undefined>(undefined);

function normalizeRole(role?: string): UserRole {
  return role?.toLowerCase() === 'admin' ? 'admin' : 'guest';
}

function normalizeZone(zone?: string | null): string {
  if (zone && ZONES.some((z) => z.code === zone)) {
    return zone;
  }
  return 'ZN-B';
}

function normalizeIllustration(icon?: string | null): IllustrationType {
  if (icon === 'cold' || icon === 'agv' || icon === 'iot' || icon === 'rack') {
    return icon;
  }
  return 'rack';
}

function resolveImageUrl(rawUrl?: string | null): string | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  const trimmed = rawUrl.trim();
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

export function WarehouseProvider({ children }: { children: React.ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [userRole, setUserRole] = useState<UserRole>('guest');
  const [userName, setUserName] = useState<string>('Pengunjung');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);

  const [items, setItems] = useState<SyncedWarehouseItem[]>([]);
  const [inboundLogs, setInboundLogs] = useState<InboundLog[]>(INITIAL_INBOUND_LOGS);
  const [todayAddedQty, setTodayAddedQty] = useState<number>(0);
  const [todayRemovedQty, setTodayRemovedQty] = useState<number>(0);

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

  const syncFromBackend = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/items`, { cache: 'no-store' });
      if (!response.ok) return;

      const payload: BackendItemEntry[] = await response.json();
      if (!Array.isArray(payload)) return;

      const mappedItems: SyncedWarehouseItem[] = payload.map((entry) => {
        const backendId = Number(entry.item_id);
        const raw = entry.item || {};
        const parsedQty = Number(raw.jumlah_palet ?? raw.jumlah ?? 0);
        const safeQty = Number.isFinite(parsedQty) && parsedQty >= 0 ? parsedQty : 0;
        const rawImage =
          raw.image_url ||
          (raw.ikon?.startsWith('/uploads/') || raw.ikon?.startsWith('uploads/')
            ? raw.ikon
            : null);

        return {
          id: `backend-${backendId}`,
          backendId,
          sku: raw.kode_sku || `GDG-${String(backendId).padStart(3, '0')}`,
          name: raw.name || `Barang #${backendId}`,
          category: raw.kategori || 'Elektronik & Energi',
          zone: normalizeZone(raw.zona),
          qty: safeQty,
          unit: 'Palet',
          illustration: normalizeIllustration(raw.ikon),
          imageUrl: resolveImageUrl(rawImage),
          updatedAt: getCurrentTimestamp()
        };
      });

      setItems(mappedItems);
    } catch {
      // Tetap biarkan kosong jika backend belum aktif atau masih kosong
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const savedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    const savedUserRaw = localStorage.getItem(USER_STORAGE_KEY);

    if (savedToken && savedUserRaw) {
      try {
        const parsedUser = JSON.parse(savedUserRaw) as AuthUser;
        if (normalizeRole(parsedUser.role) === 'admin') {
          setToken(savedToken);
          setUserRole('admin');
          setUserEmail(parsedUser.email || null);
          setUserName(parsedUser.name || 'Admin ArcVault');
        } else {
          localStorage.removeItem(TOKEN_STORAGE_KEY);
          localStorage.removeItem(USER_STORAGE_KEY);
        }
      } catch {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    }

    syncFromBackend();
  }, [syncFromBackend]);

  const setAuthSession = useCallback(
    ({ token: newToken, user }: AuthSessionPayload) => {
      const resolvedRole = normalizeRole(user?.role || 'admin');
      if (resolvedRole !== 'admin') {
        return;
      }

      const resolvedUsername = user?.username?.trim() || ADMIN_USERNAME;
      const resolvedEmail = user?.email?.trim() || null;
      const resolvedName = user?.name?.trim() || 'Admin ArcVault';

      setToken(newToken);
      setUserRole('admin');
      setUserEmail(resolvedEmail);
      setUserName(resolvedName);
      setLoginModalOpen(false);

      if (typeof window !== 'undefined') {
        localStorage.setItem(TOKEN_STORAGE_KEY, newToken);
        const userToStore: AuthUser = {
          username: resolvedUsername,
          email: resolvedEmail || undefined,
          name: resolvedName,
          role: 'admin'
        };
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userToStore));
      }

      syncFromBackend();
      setCurrentPage('admin');
    },
    [syncFromBackend]
  );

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

  const loginWithCredentials = async (username: string, password: string) => {
    const cleanUsername = username.trim();

    // Coba ambil token asli dari FastAPI /login dulu
    try {
      let res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: cleanUsername, password })
      });

      if (res.status === 422 || res.status === 415) {
        const params = new URLSearchParams();
        params.append('username', cleanUsername);
        params.append('password', password);
        res = await fetch(`${API_URL}/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: params.toString()
        });
      }

      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        const jwtToken = data.access_token || data.token;
        if (jwtToken) {
          setAuthSession({
            token: jwtToken,
            user: {
              username: cleanUsername || ADMIN_USERNAME,
              name: data.name || 'Admin ArcVault',
              role: data.role || 'admin'
            }
          });
          return { success: true };
        }
      }
    } catch {
      // Fallback ke kredensial lokal bila backend belum merespons
    }

    if (cleanUsername.toLowerCase() === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      setAuthSession({
        token: 'local-admin-jwt',
        user: {
          username: ADMIN_USERNAME,
          name: 'Admin ArcVault',
          role: 'admin'
        }
      });
      return { success: true };
    }

    return {
      success: false,
      error: 'Username atau password admin salah.'
    };
  };

  const logoutUser = () => {
    setToken(null);
    setUserRole('guest');
    setUserName('Pengunjung');
    setUserEmail(null);

    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(USER_STORAGE_KEY);
    }

    if (currentPage === 'admin') setCurrentPage('home');
  };

  const appendLog = (
    sku: string,
    itemName: string,
    zone: string,
    qty: number,
    type: 'Masuk' | 'Keluar'
  ) => {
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
    imageUrl?: string | null;
    backendId?: number;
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
    const resolvedId =
      typeof data.backendId === 'number' && data.backendId > 0
        ? `backend-${data.backendId}`
        : `itm-${Date.now()}`;

    setItems((prev) => [
      ...prev,
      {
        id: resolvedId,
        backendId: data.backendId,
        sku: skuCode,
        name: data.name.trim(),
        category: data.category,
        zone: data.zone,
        qty: data.qty,
        unit: 'Palet',
        illustration: data.illustration,
        imageUrl: resolveImageUrl(data.imageUrl),
        updatedAt: timeLabel
      }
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
        userEmail,
        token,
        isAuthenticated: Boolean(token),
        setAuthSession,
        loginModalOpen,
        openLoginModal,
        closeLoginModal,
        loginWithCredentials,
        logoutUser,
        items,
        inboundLogs,
        totalOccupied,
        remainingCapacity,
        occupancyPct,
        zoneStats,
        totalInboundCount,
        liveChartData,
        syncFromBackend,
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