'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simple client-side validation
    if (!email.includes('@')) {
      setError('Email tidak valid');
      setLoading(false);
      return;
    }
    if (password.length < 6) {
      setError('Password minimal 6 karakter');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        router.push('/dashboard');
      } else {
        setError(data.error || 'Login gagal');
      }
    } catch {
      setError('Terjadi kesalahan jaringan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white bg-opacity-90 backdrop-blur-md rounded-xl shadow-xl p-8 max-w-md w-full"
        noValidate
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800 drop-shadow-sm">
          Masuk ke E-Konseling
        </h2>

        {error && (
          <p className="mb-4 text-center text-red-600 font-medium animate-pulse">{error}</p>
        )}

        <label className="block mb-4">
          <span className="text-slate-800 font-semibold mb-1 block">Email</span>
          <input
            type="email"
            placeholder="example@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full text-slate-800 px-4 py-3 rounded-lg border border-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            required
          />
        </label>

        <label className="block mb-6 relative">
          <span className="text-slate-800 font-semibold mb-1 block">Password</span>
          <input
            type="password"
            placeholder="******"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full text-slate-800 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            required
            minLength={6}
          />
          {/* Optional: bisa tambahkan tombol show/hide password di sini */}
        </label>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg text-salte-800 font-semibold transition ${
            loading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {loading ? 'Sedang masuk...' : 'Masuk'}
        </button>

        <p className="mt-6 text-center text-gray-600">
          Belum punya akun?{' '}
          <a href="/register" className="text-indigo-600 hover:underline font-semibold">
            Daftar di sini
          </a>
        </p>
      </form>
    </div>
  );
}
