export type UserRole = 'guest' | 'user' | 'admin';
export type PageRoute = 'home' | 'products' | 'contact' | 'admin';
export type IllustrationType = 'rack' | 'cold' | 'agv' | 'iot';

export interface Zone {
  code: string;
  name: string;
  temp: string;
  maxCap: number;
}

export interface WarehouseItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  zone: string;
  qty: number;
  unit: string;
  illustration: IllustrationType;
  imageUrl?: string | null;
  updatedAt: string;
}

export interface InboundLog {
  id: string;
  sku: string;
  itemName: string;
  zone: string;
  qty: number;
  type: 'Masuk' | 'Keluar';
  timestamp: string;
  actor: string;
}

export interface ModalNotification {
  open: boolean;
  tag: string;
  title: string;
  body: string;
}