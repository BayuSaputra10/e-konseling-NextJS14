"use client";

import { useState } from "react";
import Sidebar from "@/app/components/Sidebar";

export default function CreatePage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [urgent, setUrgent] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("Anda harus login terlebih dahulu.");
      return;
    }

    const res = await fetch("/api/complaint/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, description, urgent }),
    });

    const data = await res.json();

    if (res.ok) {
      setMessage("Pengaduan berhasil dibuat.");
      setTitle("");
      setDescription("");
      setUrgent(false);
    } else {
      setMessage(data.error || "Terjadi kesalahan saat membuat pengaduan.");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <main className="flex-1 p-6 max-w-3xl mx-auto">
        <h1 className="text-3xl font-semibold mb-6">Buat Pengaduan</h1>

        {message && (
          <p
            className={`mb-4 ${
              message.includes("berhasil") ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow">
          <label className="block mb-2 font-semibold" htmlFor="title">
            Judul Pengaduan
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full p-2 border rounded mb-4"
          />

          <label className="block mb-2 font-semibold" htmlFor="description">
            Deskripsi
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="w-full p-2 border rounded mb-4"
            rows={5}
          ></textarea>

          <label className="inline-flex items-center mb-4">
            <input
              type="checkbox"
              checked={urgent}
              onChange={(e) => setUrgent(e.target.checked)}
              className="mr-2"
            />
            Urgensi Tinggi
          </label>

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Kirim Pengaduan
          </button>
        </form>
      </main>
    </div>
  );
}
  