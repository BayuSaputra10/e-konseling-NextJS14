"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../components/Sidebar";

interface Complaint {
  id: number;
  title: string;
  description: string;
  urgent: boolean;
  createdAt: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/login");

    fetch("/api/complaint/user", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) setError(data.error);
        else setComplaints(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Gagal mengambil data pengaduan.");
        setLoading(false);
      });
  }, [router]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-semibold mb-6">Dashboard Pengguna</h1>

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : complaints.length === 0 ? (
          <p>Belum ada pengaduan.</p>
        ) : (
          <div className="grid gap-6">
            {complaints.map((c) => (
              <div
                key={c.id}
                className="bg-white p-4 shadow rounded border border-gray-200"
              >
                <h3 className="font-bold text-lg">{c.title}</h3>
                <p className="mt-2">{c.description}</p>
                <p className="text-sm text-gray-500 mt-2">
                  {c.urgent ? "⛔ Urgensi Tinggi" : "📝 Biasa"} -{" "}
                  {new Date(c.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
