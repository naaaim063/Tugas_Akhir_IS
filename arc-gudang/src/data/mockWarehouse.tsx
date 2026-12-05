import { Zone, WarehouseItem, InboundLog } from '../types/warehouse';

export const TOTAL_WAREHOUSE_CAPACITY = 2000;

export const ZONES: Zone[] = [
  { code: 'ZN-A', name: 'Cold-Chain Vault', temp: '-18.4°C', maxCap: 600 },
  { code: 'ZN-B', name: 'High-Bay Racking', temp: '21.0°C', maxCap: 900 },
  { code: 'ZN-C', name: 'Cross-Dock Express', temp: '22.5°C', maxCap: 500 }
];

export const INITIAL_ITEMS: WarehouseItem[] = [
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

export const INITIAL_INBOUND_LOGS: InboundLog[] = [
  { id: 'INB-401', sku: 'GDG-LOG-06', itemName: 'Karton Kemasan Heavy-Duty Export', zone: 'ZN-C', qty: 65, type: 'Masuk', timestamp: '05 Des, 16:10', actor: 'Admin Sistem' },
  { id: 'INB-400', sku: 'GDG-FNB-05', itemName: 'Bahan Baku Pangan Beku Ekspor', zone: 'ZN-A', qty: 90, type: 'Masuk', timestamp: '05 Des, 14:30', actor: 'Admin Sistem' },
  { id: 'INB-399', sku: 'GDG-IOT-04', itemName: 'Gateway Sensor RFID & Smart Pallet', zone: 'ZN-C', qty: 40, type: 'Masuk', timestamp: '05 Des, 13:05', actor: 'Admin Sistem' },
  { id: 'INB-398', sku: 'GDG-MCN-03', itemName: 'Unit Motor Servo & Konveyor Otomatis', zone: 'ZN-B', qty: 55, type: 'Masuk', timestamp: '05 Des, 11:20', actor: 'Admin Sistem' }
];

export const BASE_CHART_SERIES = [
  { day: 'Sen', masuk: 140, keluar: 95 },
  { day: 'Sel', masuk: 185, keluar: 120 },
  { day: 'Rab', masuk: 160, keluar: 145 },
  { day: 'Kam', masuk: 210, keluar: 130 },
  { day: 'Jum', masuk: 195, keluar: 160 },
  { day: 'Sab', masuk: 250, keluar: 110 }
];