'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { registerUser } from '@/lib/backendless';

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !email || !password) {
      setError('Semua field harus diisi');
      return;
    }

    if (password.length < 6) {
      setError('Password minimal 6 karakter');
      return;
    }

    try {
      setLoading(true);
      await registerUser(email, password, username);
      router.push('/login'); // arahkan ke login setelah sukses
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Gambar kiri */}
      <div className="hidden md:block w-1/2">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/3600167.jpg')" }}
        />
      </div>

      {/* Form registrasi kanan */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-4 bg-[#0D0D12]">
        <div className="w-full max-w-xs p-5 space-y-4 rounded-lg border border-[#2D2D3D] bg-[#12121A]">
          <h1 className="text-xl font-bold text-center text-[#4A90E2]">Daftar</h1>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block mb-1 text-gray-300 text-xs" htmlFor="username">
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-[#1E1E2A] text-white rounded border border-[#2D2D3D] placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-[#B16CEA]"
                placeholder="username"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-300 text-xs" htmlFor="email">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-[#1E1E2A] text-white rounded border border-[#2D2D3D] placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-[#B16CEA]"
                placeholder="email@example.com"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-300 text-xs" htmlFor="password">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-[#1E1E2A] text-white rounded border border-[#2D2D3D] placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-[#B16CEA]"
                placeholder="••••••"
                required
              />
            </div>

            {error && (
              <p className="text-xs text-red-400 text-center mt-1">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-1.5 text-sm font-semibold text-white rounded bg-gradient-to-r from-[#4A90E2] to-[#B16CEA] hover:from-[#B16CEA] hover:to-[#4A90E2] transition-all duration-300 shadow-[0_0_6px_rgba(74,144,226,0.3)] disabled:opacity-50"
            >
              {loading ? 'Mendaftar...' : 'Daftar'}
            </button>
          </form>

          <p className="text-center text-gray-400 text-xs mt-2">
            Sudah punya akun?{' '}
            <a href="/login" className="text-[#B16CEA] font-medium hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
