'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-blue-900 text-white py-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Selamat Datang di E-Konseling Unila</h1>
          <p className="text-lg md:text-xl">Layanan konseling daring untuk mahasiswa dan masyarakat</p>
          <div className="mt-6 flex justify-center gap-4">
            <Link href="/login" className="bg-white text-blue-900 px-6 py-2 rounded font-semibold shadow hover:bg-gray-100 transition">Masuk</Link>
            <Link href="/register" className="bg-transparent border border-white px-6 py-2 rounded font-semibold hover:bg-white hover:text-blue-900 transition">Daftar</Link>
          </div>
        </motion.div>
      </section>

      <section className="bg-white text-blue-900 py-12 px-6 text-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold mb-4">Ketua UPA-BK Universitas Lampung</h2>
          <div className="flex flex-col items-center">
            <Image
              src="/images/ketua-upa-bk.jpg"
              alt="Foto Ketua UPA-BK"
              width={160}
              height={160}
              className="rounded-full object-cover mb-4 shadow-lg"
            />
            <p className="text-lg font-semibold">Dr. Nama Ketua, M.Psi</p>
            <p className="text-sm text-gray-600">Ketua UPA-BK Unila</p>
          </div>
        </motion.div>
      </section>

      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl text-blue-900 font-bold text-center mb-12">Fitur Unggulan</h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
          initial="hidden"
          whileInView="visible"
          transition={{ staggerChildren: 0.2 }}
          viewport={{ once: true }}
        >
          {[{
            title: 'Konseling Mandiri',
            desc: 'Isi asesmen dan dapatkan saran mandiri dari sistem kami secara langsung.'
          }, {
            title: 'Kirim Keluhan',
            desc: 'Laporkan permasalahan pribadi atau akademik Anda secara aman dan rahasia.'
          }, {
            title: 'Ditangani oleh Profesional',
            desc: 'Keluhan Anda akan disortir dan ditindaklanjuti oleh konselor kampus sesuai tingkat urgensi.'
          }].map((f, i) => (
            <motion.div
              key={i}
              className="bg-blue-900 rounded-xl shadow p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="py-16 px-6 bg-gray-900">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-6">Asesmen Kesejahteraan Mental</h2>
          <p className="mb-6">Gunakan fitur asesmen untuk mengevaluasi kondisi mental Anda dan dapatkan saran langsung dari sistem kami.</p>
          <Link href="/assessment" className="inline-block bg-blue-700 text-blue-900 px-6 py-3 rounded font-semibold hover:bg-blue-800 transition">Mulai Asesmen</Link>
        </motion.div>
      </section>

      <section className="bg-blue-900 py-16 px-6">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-6">Cara Menggunakan</h2>
          <ol className="text-left space-y-4">
            <li><span className="font-semibold">1.</span> Daftar atau login ke akun Anda.</li>
            <li><span className="font-semibold">2.</span> Pilih menu asesmen atau buat pengaduan.</li>
            <li><span className="font-semibold">3.</span> Isi data dengan jujur dan lengkap.</li>
            <li><span className="font-semibold">4.</span> Konselor akan mengevaluasi dan menghubungi jika diperlukan.</li>
          </ol>
        </motion.div>
      </section>

      <footer className="bg-gray-800 text-white py-10 px-6 mt-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} E-Konseling Unila. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="https://www.unila.ac.id" className="hover:underline">Unila</Link>
            <Link href="https://upa-bk.unila.ac.id" className="hover:underline">UPA-BK</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
