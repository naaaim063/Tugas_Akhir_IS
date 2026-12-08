'use client';

import React, { useState } from 'react';
import { Lock, X } from 'lucide-react';
import { useWarehouse } from '../context/warehousecontext';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function LoginModal() {
  const { loginModalOpen, closeLoginModal, setAuthSession, loginWithCredentials } = useWarehouse();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!loginModalOpen) return null;

  const resetForm = () => {
    setUsername('');
    setPassword('');
    setError('');
  };

  const authenticateWithJwt = async (loginUsername: string, loginPassword: string) => {
    setLoading(true);
    setError('');

    const cleanUsername = loginUsername.trim().toLowerCase();

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: cleanUsername,
          password: loginPassword,
        }),
      });

      if (response.status === 404) {
        const localResult = loginWithCredentials(cleanUsername, loginPassword);
        if (localResult.success) {
          resetForm();
          closeLoginModal();
          return true;
        }
        setError(localResult.error || 'Username atau password admin salah.');
        return false;
      }

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || data.message || 'Username atau password admin salah.');
        return false;
      }

      const token: string | undefined = data.access_token || data.token;
      if (!token) {
        setError('Token JWT tidak ditemukan pada respons server.');
        return false;
      }

      localStorage.setItem('access_token', token);

      setAuthSession({
        token,
        user: {
          username: data.user?.username ?? cleanUsername,
          name: data.user?.name ?? 'Admin ArcVault',
          role: 'admin',
        },
      });

      resetForm();
      closeLoginModal();
      return true;
    } catch {
      const localResult = loginWithCredentials(cleanUsername, loginPassword);
      if (localResult.success) {
        resetForm();
        closeLoginModal();
        return true;
      }

      setError(localResult.error || 'Gagal terhubung ke server autentikasi.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await authenticateWithJwt(username, password);
  };

  const handleClose = () => {
    if (loading) return;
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
              <div className="font-mono-tech text-[10px] uppercase text-[#2563EB]">AUTENTIKASI ADMIN</div>
              <h3 className="font-display text-xl font-bold text-[#09142B]">Masuk ke Admin</h3>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="p-2 rounded-xl hover:bg-[#EEF4FF] text-[#09142B] disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-3.5">
          <div>
            <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">
              Username
            </label>
            <input
              type="text"
              required
              disabled={loading}
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
              }}
              placeholder="username"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/40 border border-blue-200 text-sm text-black placeholder:text-gray-400 disabled:opacity-60"
            />
          </div>
          <div>
            <label className="block font-mono-tech text-[11px] uppercase text-[#0F2147] mb-1">
              Password
            </label>
            <input
              type="password"
              required
              disabled={loading}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="••••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF4FF]/40 border border-blue-200 text-sm text-black placeholder:text-gray-400 disabled:opacity-60"
            />
          </div>
          {error && (
            <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-[#09142B] hover:bg-[#2563EB] disabled:opacity-60 text-white font-display font-semibold text-sm transition-colors"
          >
            {loading ? 'Memverifikasi...' : 'Masuk Admin'}
          </button>
        </form>
      </div>
    </div>
  );
}