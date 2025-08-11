'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-blue-900">E-Konseling Unila</Link>
        <div className="flex space-x-6 text-sm font-medium">
          <Link href="/" className="hover:text-blue-700">Beranda</Link>
          <Link href="/assessment" className="hover:text-blue-700">Asesmen</Link>
          <Link href="/login" className="hover:text-blue-700">Masuk</Link>
          <Link href="/register" className="hover:text-blue-700">Daftar</Link>
        </div>
      </div>
    </nav>
  );
}
