'use client';

import React, { useState } from 'react';
import { Lock, X } from 'lucide-react';
import { useWarehouse } from '../context/warehousecontext';

export default function LoginModal() {
  const { loginModalOpen, closeLoginModal, loginWithCredentials, loginAsDemo } = useWarehouse();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!loginModalOpen) return null;

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setError('');
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = loginWithCredentials(email, password);
    if (result.success) {
      resetForm();
    } else {
      setError(result.error || 'Terjadi kesalahan login.');
    }
  };

  const handleQuickDemo = (role: 'admin' | 'user') => {
    loginAsDemo(role);
    resetForm();
  };

  const handleClose = () => {
    resetForm();
    closeLoginModal();
  };

  return (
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
          <button onClick={handleClose} className="p-2 rounded-xl hover:bg-[#EEF4FF] text-[#09142B]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-3.5">
          <div>
            <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              placeholder="admin@arcvault.id"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/40 border border-blue-200 text-sm"
            />
          </div>
          <div>
            <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/40 border border-blue-200 text-sm"
            />
          </div>
          {error && (
            <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {error}
            </div>
          )}
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#09142B] hover:bg-[#2563EB] text-white font-display font-semibold text-sm"
          >
            Masuk
          </button>
        </form>

        <div className="pt-3 border-t border-blue-100 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => handleQuickDemo('admin')}
            className="p-2.5 rounded-xl bg-[#EEF4FF] border border-blue-200 text-left"
          >
            <div className="font-display font-bold text-xs text-[#1D4ED8]">Masuk Admin</div>
            <div className="font-mono-tech text-[10px] text-[#0F2147]/70">admin@arcvault.id</div>
          </button>
          <button
            type="button"
            onClick={() => handleQuickDemo('user')}
            className="p-2.5 rounded-xl bg-white border border-blue-200 text-left"
          >
            <div className="font-display font-bold text-xs text-[#09142B]">User Biasa</div>
            <div className="font-mono-tech text-[10px] text-[#0F2147]/70">user@arcvault.id</div>
          </button>
        </div>
      </div>
    </div>
  );
}