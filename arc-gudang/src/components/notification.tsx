'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useWarehouse } from '../context/warehousecontext';

export default function NotificationModal() {
  const { modal, closeNotification } = useWarehouse();

  if (!modal.open) return null;

  return (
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
        <button
          onClick={closeNotification}
          className="w-full py-2.5 rounded-xl bg-[#09142B] text-white font-display font-semibold text-sm"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}